import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function GlobalUniverseCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x101827, 0.042);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 0, 12);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    const disposables: Array<{ dispose: () => void }> = [];

    // Helper to build wireframe geometric floaters distributed along scroll depth
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    const matBlue = new THREE.LineBasicMaterial({ color: 0x58a6ff, transparent: true, opacity: 0.22 });
    const matOrange = new THREE.LineBasicMaterial({ color: 0xff9b54, transparent: true, opacity: 0.2 });
    const matSlate = new THREE.LineBasicMaterial({ color: 0x34445a, transparent: true, opacity: 0.35 });
    disposables.push(matBlue, matOrange, matSlate);

    const shapes: Array<{ mesh: THREE.Object3D; speedX: number; speedY: number; floatPhase: number; baseY: number }> = [];

    const specs = [
      { geo: new THREE.IcosahedronGeometry(1.5, 0), mat: matBlue, pos: [-6.8, 2.2, -3.5], sx: 0.09, sy: 0.14 },
      { geo: new THREE.OctahedronGeometry(1.15, 0), mat: matOrange, pos: [6.5, -2.5, -4.5], sx: 0.12, sy: -0.1 },
      { geo: new THREE.TorusGeometry(1.8, 0.35, 6, 20), mat: matSlate, pos: [-5.6, -5.5, -6.0], sx: 0.07, sy: 0.11 },
      { geo: new THREE.DodecahedronGeometry(1.3, 0), mat: matBlue, pos: [5.8, -8.8, -5.0], sx: -0.08, sy: 0.12 },
      { geo: new THREE.OctahedronGeometry(1.4, 1), mat: matOrange, pos: [-6.2, -12.5, -5.5], sx: 0.06, sy: -0.09 },
      { geo: new THREE.IcosahedronGeometry(1.25, 0), mat: matSlate, pos: [6.4, -15.8, -4.5], sx: -0.1, sy: 0.08 },
      { geo: new THREE.TorusGeometry(1.5, 0.22, 6, 18), mat: matBlue, pos: [-5.4, -19.2, -5.8], sx: 0.08, sy: 0.13 },
      { geo: new THREE.DodecahedronGeometry(1.1, 0), mat: matOrange, pos: [5.6, -22.5, -4.8], sx: 0.11, sy: -0.07 },
    ];

    specs.forEach((s, idx) => {
      const wire = new THREE.WireframeGeometry(s.geo);
      const line = new THREE.LineSegments(wire, s.mat);
      line.position.set(s.pos[0], s.pos[1], s.pos[2]);
      worldGroup.add(line);
      disposables.push(s.geo, wire);
      shapes.push({
        mesh: line,
        speedX: s.sx,
        speedY: s.sy,
        floatPhase: idx * 1.15,
        baseY: s.pos[1],
      });
    });

    // Global 3D Starfield + Data Nodes spanning full scroll height
    const nodeCount = 420;
    const nodePos = new Float32Array(nodeCount * 3);
    const nodeColors = new Float32Array(nodeCount * 3);
    const cBlue = new THREE.Color(0x58a6ff);
    const cOrange = new THREE.Color(0xff9b54);
    const cLight = new THREE.Color(0xf8fafc);

    for (let i = 0; i < nodeCount; i++) {
      nodePos[i * 3] = (Math.random() - 0.5) * 28;
      nodePos[i * 3 + 1] = 8 - Math.random() * 40;
      nodePos[i * 3 + 2] = -1.5 - Math.random() * 14;

      const pick = Math.random();
      const col = pick < 0.3 ? cBlue : pick < 0.45 ? cOrange : cLight;
      nodeColors[i * 3] = col.r;
      nodeColors[i * 3 + 1] = col.g;
      nodeColors[i * 3 + 2] = col.b;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(nodePos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(nodeColors, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
    });
    const stars = new THREE.Points(starGeo, starMat);
    worldGroup.add(stars);
    disposables.push(starGeo, starMat);

    // Subtle glowing orbital ribbon traversing vertically across sections
    const curvePoints: THREE.Vector3[] = [];
    for (let i = 0; i <= 60; i++) {
      const t = i / 60;
      curvePoints.push(
        new THREE.Vector3(
          Math.sin(t * Math.PI * 5) * 6.2,
          6 - t * 32,
          -6.5 + Math.cos(t * Math.PI * 5) * 2.5
        )
      );
    }
    const curve = new THREE.CatmullRomCurve3(curvePoints);
    const ribbonGeo = new THREE.TubeGeometry(curve, 120, 0.025, 6, false);
    const ribbonMat = new THREE.MeshBasicMaterial({
      color: 0x58a6ff,
      transparent: true,
      opacity: 0.14,
      wireframe: true,
    });
    const ribbon = new THREE.Mesh(ribbonGeo, ribbonMat);
    worldGroup.add(ribbon);
    disposables.push(ribbonGeo, ribbonMat);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollProgress = 0;
    let targetScroll = 0;

    const handlePointerMove = (e: MouseEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    handleScroll();
    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    let isVisible = true;

    const handleVisibility = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const elapsed = clock.getElapsedTime();
      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;
      scrollProgress += (targetScroll - scrollProgress) * 0.06;

      // Smoothly glide camera down the 3D universe as the user scrolls
      camera.position.y = -scrollProgress * 22;
      camera.position.x = pointer.x * 0.9;
      camera.rotation.x = -pointer.y * 0.04;
      camera.rotation.y = -pointer.x * 0.05;

      for (const s of shapes) {
        s.mesh.rotation.x = elapsed * s.speedX + scrollProgress * Math.PI;
        s.mesh.rotation.y = elapsed * s.speedY + pointer.x * 0.3;
        s.mesh.position.y = s.baseY + Math.sin(elapsed * 0.65 + s.floatPhase) * 0.45;
      }

      stars.rotation.y = elapsed * 0.012 + scrollProgress * 0.35;
      ribbon.rotation.y = elapsed * 0.02;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen overflow-hidden"
    />
  );
}
