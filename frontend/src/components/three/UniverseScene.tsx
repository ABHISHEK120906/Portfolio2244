import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function UniverseScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 8.5;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    group.position.set(1.6, 0.1, 0);
    scene.add(group);

    // Core architectural wireframe polyhedron
    const icoGeo = new THREE.IcosahedronGeometry(1.75, 1);
    const wireGeo = new THREE.WireframeGeometry(icoGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0xd4d4d8,
      transparent: true,
      opacity: 0.16,
    });
    const core = new THREE.LineSegments(wireGeo, wireMat);
    group.add(core);

    // Inner subtle core points
    const corePointsMat = new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: 0.045,
      transparent: true,
      opacity: 0.55,
    });
    const corePoints = new THREE.Points(icoGeo, corePointsMat);
    group.add(corePoints);

    // Orbit Ring 1 — Full Stack Development (sky steel)
    const ring1Geo = new THREE.TorusGeometry(2.65, 0.008, 8, 120);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.34,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI * 0.38;
    ring1.rotation.y = Math.PI * 0.15;
    group.add(ring1);

    // Orbit Ring 2 — Data Analytics (amber signal)
    const ring2Geo = new THREE.TorusGeometry(3.25, 0.008, 8, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.28,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = Math.PI * 0.62;
    ring2.rotation.y = -Math.PI * 0.22;
    group.add(ring2);

    // Sparse ambient starfield particles
    const starCount = 260;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 18;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xe4e4e7,
      size: 0.028,
      transparent: true,
      opacity: 0.38,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handlePointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      group.position.x = w < 1024 ? 0 : 1.65;
      group.scale.setScalar(w < 640 ? 0.68 : w < 1024 ? 0.85 : 1);
    };

    handleResize();
    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;

      core.rotation.y = elapsed * 0.09 + pointer.x * 0.25;
      core.rotation.x = elapsed * 0.05 + pointer.y * 0.18;
      corePoints.rotation.copy(core.rotation);

      ring1.rotation.z = elapsed * 0.12;
      ring2.rotation.z = -elapsed * 0.08;

      group.rotation.y = pointer.x * 0.12;
      group.rotation.x = pointer.y * 0.08;
      stars.rotation.y = elapsed * 0.01;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      icoGeo.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      corePointsMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      starGeo.dispose();
      starMat.dispose();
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
      className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden opacity-90"
    />
  );
}

