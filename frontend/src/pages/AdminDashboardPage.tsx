import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Award,
  Briefcase,
  Check,
  Code2,
  ExternalLink,
  FileText,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  Lock,
  LogOut,
  Mail,
  Pencil,
  Plus,
  ShieldCheck,
  Trash2,
  Upload,
  UserCircle2,
  X,
} from 'lucide-react';
import { apiFetch, setStoredToken } from '../api/client';
import { DocumentsManager } from '../components/admin/DocumentsManager';
import { AcademicRecordsManager } from '../components/admin/AcademicRecordsManager';
import {
  CERTIFICATION_CATEGORIES,
  type AdminAcademicRecord,
  type AdminOverview,
  type AdminUser,
  type Certification,
  type ContactMessage,
  type Education,
  type Experience,
  type ExperienceType,
  type ManagedDocument,
  type Profile,
  type Project,
  type ProjectWorld,
  type Skill,
  type SkillWorld,
} from '../types/portfolio';

type TabKey =
  | 'overview'
  | 'profile'
  | 'projects'
  | 'skills'
  | 'experience'
  | 'education'
  | 'academics'
  | 'certifications'
  | 'documents'
  | 'messages';

const inputCls =
  'w-full border border-white/[0.12] bg-obsidian-950/80 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 outline-none focus:border-sky-300/70';
const labelCls = 'mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400';

export function AdminDashboardPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [tab, setTab] = useState<TabKey>('overview');
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [education, setEducation] = useState<Education[]>([]);
  const [academicRecords, setAcademicRecords] = useState<AdminAcademicRecord[]>([]);
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [documents, setDocuments] = useState<ManagedDocument[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  const notify = (type: 'ok' | 'err', text: string) => {
    setToast({ type, text });
    window.setTimeout(() => setToast(null), 3500);
  };

  const loadAll = async () => {
    try {
      const me = await apiFetch<{ user: AdminUser }>('/api/auth/me');
      setUser(me.user);

      const [ov, prof, proj, sk, exp, edu, acad, cert, docs, msg] = await Promise.all([
        apiFetch<AdminOverview>('/api/admin/overview'),
        apiFetch<Profile>('/api/admin/profile'),
        apiFetch<Project[]>('/api/admin/projects'),
        apiFetch<Skill[]>('/api/admin/skills'),
        apiFetch<Experience[]>('/api/admin/experiences'),
        apiFetch<Education[]>('/api/admin/education'),
        apiFetch<AdminAcademicRecord[]>('/api/admin/academic-records'),
        apiFetch<Certification[]>('/api/admin/certifications'),
        apiFetch<ManagedDocument[]>('/api/admin/documents'),
        apiFetch<ContactMessage[]>('/api/admin/messages'),
      ]);

      setOverview(ov);
      setProfile(prof);
      setProjects(proj);
      setSkills(sk);
      setExperiences(exp);
      setEducation(edu);
      setAcademicRecords(acad);
      setCertifications(cert);
      setDocuments(docs);
      setMessages(msg);
    } catch {
      setStoredToken(null);
      navigate('/admin', { replace: true });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogout = async () => {
    try {
      await apiFetch('/api/auth/logout', { method: 'POST' });
    } catch {
      // ignore
    }
    setStoredToken(null);
    navigate('/admin', { replace: true });
  };

  const uploadFile = async (file: File): Promise<string> => {
    const fd = new FormData();
    fd.append('file', file);
    const res = await apiFetch<{ url: string }>('/api/admin/upload', {
      method: 'POST',
      body: fd,
    });
    return res.url;
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-obsidian-950">
        <div className="h-9 w-9 animate-spin border border-white/15 border-t-sky-300" />
      </div>
    );
  }

  const navItems: Array<{ key: TabKey; label: string; icon: typeof LayoutDashboard; badge?: number }> = [
    { key: 'overview', label: 'Overview', icon: LayoutDashboard },
    { key: 'profile', label: 'Profile & Resume', icon: UserCircle2 },
    { key: 'projects', label: 'Projects', icon: FolderKanban, badge: projects.length },
    { key: 'skills', label: 'Skills', icon: Code2, badge: skills.length },
    { key: 'experience', label: 'Experience', icon: Briefcase, badge: experiences.length },
    { key: 'education', label: 'Education', icon: GraduationCap, badge: education.length },
    { key: 'academics', label: 'Academic Records', icon: ShieldCheck, badge: academicRecords.length },
    { key: 'certifications', label: 'Certifications', icon: Award, badge: certifications.length },
    { key: 'documents', label: 'Documents Vault', icon: FileText, badge: documents.length },
    {
      key: 'messages',
      label: 'Messages',
      icon: Mail,
      badge: overview?.unreadMessages || 0,
    },
  ];

  return (
    <div className="min-h-screen bg-obsidian-950 text-zinc-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-obsidian-950/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center border border-sky-300/40 bg-sky-300/[0.08] font-display text-xs font-semibold text-sky-200">
              AM
            </span>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-100">
                Admin Dashboard
              </p>
              <p className="font-mono text-[10px] text-zinc-500">{user?.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 border border-white/[0.12] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-300 hover:border-white/30 hover:text-white"
            >
              View Live Site <ExternalLink className="h-3 w-3" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 border border-white/[0.12] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-300 hover:border-red-400/50 hover:text-red-200"
            >
              <LogOut className="h-3 w-3" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 border px-4 py-3 font-mono text-xs shadow-xl ${
            toast.type === 'ok'
              ? 'border-emerald-400/40 bg-obsidian-900 text-emerald-200'
              : 'border-red-400/40 bg-obsidian-900 text-red-200'
          }`}
        >
          {toast.text}
        </div>
      )}

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 py-8 sm:px-8 lg:grid-cols-12">
        {/* Sidebar */}
        <aside className="lg:col-span-3">
          <nav className="glass-panel flex flex-wrap gap-1 p-2 lg:flex-col">
            {navItems.map(({ key, label, icon: Icon, badge }) => {
              const active = tab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTab(key)}
                  className={`flex items-center justify-between gap-2 px-3.5 py-2.5 text-left font-mono text-[11px] uppercase tracking-[0.12em] transition-colors lg:w-full ${
                    active
                      ? 'bg-sky-300/[0.12] text-sky-200 border-l-2 border-sky-300'
                      : 'text-zinc-400 hover:bg-white/[0.03] hover:text-zinc-100 border-l-2 border-transparent'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-3.5 w-3.5" />
                    {label}
                  </span>
                  {badge !== undefined && badge > 0 && (
                    <span
                      className={`px-1.5 py-0.5 text-[10px] ${
                        key === 'messages'
                          ? 'bg-amber-400 text-obsidian-950 font-semibold'
                          : 'bg-white/[0.06] text-zinc-400'
                      }`}
                    >
                      {badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Workspace */}
        <main className="lg:col-span-9">
          {tab === 'overview' && overview && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { label: 'Projects', val: overview.projects },
                  { label: 'Skills', val: overview.skills },
                  { label: 'Experience / Sims', val: overview.experiences },
                  { label: 'Education', val: overview.education },
                  { label: 'Academic Records', val: overview.academicRecords },
                  { label: 'Certifications', val: overview.certifications },
                  { label: 'Vault Documents', val: overview.documents },
                  { label: 'Unread Messages', val: overview.unreadMessages },
                ].map((card) => (
                  <div key={card.label} className="glass-panel p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                      {card.label}
                    </p>
                    <p className="mt-2 font-display text-3xl font-semibold text-white">
                      {card.val}
                    </p>
                  </div>
                ))}
              </div>
              <div className="glass-panel p-6">
                <h2 className="font-display text-lg font-semibold text-white">Quick Actions</h2>
                <p className="mt-1 text-sm text-zinc-400">
                  Update your portrait, upload your resume PDF, link your GitHub username, add new Data Analytics dashboards, or read contact submissions.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setTab('profile')}
                    className="bg-zinc-100 px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-obsidian-950 hover:bg-sky-200"
                  >
                    Edit Profile &amp; Resume
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab('projects')}
                    className="border border-white/20 px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-zinc-200 hover:border-white/40"
                  >
                    Manage Projects
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab('messages')}
                    className="border border-amber-400/40 px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-amber-300 hover:bg-amber-400/10"
                  >
                    View Messages ({overview.unreadMessages})
                  </button>
                </div>
              </div>
            </div>
          )}

          {tab === 'profile' && (
            <ProfileEditor
              profile={
                profile ?? {
                  id: 'primary',
                  fullName: 'Abhishek Mutthalkar',
                  title: 'Full Stack Developer | Data Analyst',
                  tagline: 'Turning Ideas into Digital Experiences and Data into Insights.',
                  aboutText:
                    'I am a BCA student with a strong interest in Full Stack Development and Data Analytics. I enjoy building useful web applications, working with databases, exploring datasets, and transforming raw information into meaningful insights.',
                  aboutSecondary:
                    'My focus is on continuous learning, practical projects, and developing solutions to real-world problems.',
                  technicalInterests: [],
                  professionalGoals: null,
                  availabilityStatus: 'Open to Internships & Collaborations',
                  isAvailable: true,
                  email: null,
                  phone: null,
                  location: null,
                  college: 'G. H. Raisoni SkillTech University',
                  degree: 'Bachelor of Computer Applications (BCA)',
                  sgpa: '9.96',
                  cgpa: '9.50',
                  graduationInfo: null,
                  linkedinUrl: null,
                  githubUrl: null,
                  githubUsername: null,
                  avatarUrl: null,
                  resumeUrl: null,
                  updatedAt: new Date().toISOString(),
                }
              }
              uploadFile={uploadFile}
              onSaved={(updated) => {
                setProfile(updated);
                notify('ok', 'Profile saved to PostgreSQL.');
              }}
              onError={(msg) => notify('err', msg)}
            />
          )}

          {tab === 'projects' && (
            <ProjectsManager
              projects={projects}
              uploadFile={uploadFile}
              onChange={async () => {
                await loadAll();
                notify('ok', 'Projects updated.');
              }}
              onError={(msg) => notify('err', msg)}
            />
          )}

          {tab === 'skills' && (
            <SkillsManager
              skills={skills}
              onChange={async () => {
                await loadAll();
                notify('ok', 'Skills updated.');
              }}
              onError={(msg) => notify('err', msg)}
            />
          )}

          {tab === 'experience' && (
            <ExperienceManager
              experiences={experiences}
              onChange={async () => {
                await loadAll();
                notify('ok', 'Experience records updated.');
              }}
              onError={(msg) => notify('err', msg)}
            />
          )}

          {tab === 'education' && (
            <EducationManager
              education={education}
              onChange={async () => {
                await loadAll();
                notify('ok', 'Education records updated.');
              }}
              onError={(msg) => notify('err', msg)}
            />
          )}

          {tab === 'academics' && (
            <AcademicRecordsManager
              profile={profile}
              records={academicRecords}
              documents={documents}
              onChange={loadAll}
              onError={(msg) => notify('err', msg)}
              onSuccess={(msg) => notify('ok', msg)}
            />
          )}

          {tab === 'certifications' && (
            <CertificationsManager
              certifications={certifications}
              documents={documents}
              onChange={async () => {
                await loadAll();
                notify('ok', 'Certifications updated.');
              }}
              onError={(msg) => notify('err', msg)}
            />
          )}

          {tab === 'documents' && (
            <DocumentsManager
              documents={documents}
              onChange={loadAll}
              onError={(msg) => notify('err', msg)}
              onSuccess={(msg) => notify('ok', msg)}
            />
          )}

          {tab === 'messages' && (
            <MessagesManager
              messages={messages}
              onChange={async () => {
                await loadAll();
              }}
              onError={(msg) => notify('err', msg)}
            />
          )}
        </main>
      </div>
    </div>
  );
}

/* ---------- SUB-COMPONENTS ---------- */

function ProfileEditor({
  profile,
  uploadFile,
  onSaved,
  onError,
}: {
  profile: Profile;
  uploadFile: (file: File) => Promise<string>;
  onSaved: (p: Profile) => void;
  onError: (msg: string) => void;
}) {
  const [form, setForm] = useState({
    fullName: profile.fullName,
    title: profile.title,
    tagline: profile.tagline,
    aboutText: profile.aboutText,
    aboutSecondary: profile.aboutSecondary ?? '',
    technicalInterestsText: profile.technicalInterests.join(', '),
    professionalGoals: profile.professionalGoals ?? '',
    availabilityStatus: profile.availabilityStatus,
    isAvailable: profile.isAvailable,
    email: profile.email ?? '',
    phone: profile.phone ?? '',
    location: profile.location ?? '',
    college: profile.college,
    degree: profile.degree,
    cgpa: profile.cgpa ?? '',
    graduationInfo: profile.graduationInfo ?? '',
    linkedinUrl: profile.linkedinUrl ?? '',
    githubUrl: profile.githubUrl ?? '',
    githubUsername: profile.githubUsername ?? '',
    avatarUrl: profile.avatarUrl ?? '',
    resumeUrl: profile.resumeUrl ?? '',
  });
  const [saving, setSaving] = useState(false);

  const handleUpload = async (field: 'avatarUrl' | 'resumeUrl', file: File | undefined) => {
    if (!file) return;
    try {
      const url = await uploadFile(file);
      setForm((prev) => ({ ...prev, [field]: url }));
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Upload failed.');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        technicalInterests: form.technicalInterestsText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      };
      const updated = await apiFetch<Profile>('/api/admin/profile', {
        method: 'PUT',
        body: JSON.stringify(payload),
      });
      onSaved(updated);
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Failed to save profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="glass-panel space-y-6 p-6 sm:p-8">
      <h2 className="font-display text-2xl font-semibold text-white">Profile, Contact &amp; Resume</h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls}>Full Name</label>
          <input className={inputCls} value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required />
        </div>
        <div>
          <label className={labelCls}>Professional Title</label>
          <input className={inputCls} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>Hero Tagline</label>
          <input className={inputCls} value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} required />
        </div>
        <div>
          <label className={labelCls}>Availability Status</label>
          <input className={inputCls} value={form.availabilityStatus} onChange={(e) => setForm({ ...form, availabilityStatus: e.target.value })} />
        </div>
        <div className="flex items-end pb-2">
          <label className="flex cursor-pointer items-center gap-2.5 text-sm text-zinc-300">
            <input
              type="checkbox"
              checked={form.isAvailable}
              onChange={(e) => setForm({ ...form, isAvailable: e.target.checked })}
              className="h-4 w-4 accent-emerald-400"
            />
            Show active availability dot
          </label>
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>About (Primary Paragraph)</label>
          <textarea rows={3} className={inputCls} value={form.aboutText} onChange={(e) => setForm({ ...form, aboutText: e.target.value })} required />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>About (Secondary Paragraph)</label>
          <textarea rows={2} className={inputCls} value={form.aboutSecondary} onChange={(e) => setForm({ ...form, aboutSecondary: e.target.value })} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>Technical Interests (comma-separated)</label>
          <input className={inputCls} value={form.technicalInterestsText} onChange={(e) => setForm({ ...form, technicalInterestsText: e.target.value })} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>Professional Goals</label>
          <textarea rows={2} className={inputCls} value={form.professionalGoals} onChange={(e) => setForm({ ...form, professionalGoals: e.target.value })} />
        </div>
        <div>
          <label className={labelCls}>College</label>
          <input className={inputCls} value={form.college} onChange={(e) => setForm({ ...form, college: e.target.value })} required />
        </div>
        <div>
          <label className={labelCls}>Degree</label>
          <input className={inputCls} value={form.degree} onChange={(e) => setForm({ ...form, degree: e.target.value })} required />
        </div>
        <div>
          <label className={labelCls}>CGPA</label>
          <input className={inputCls} value={form.cgpa} onChange={(e) => setForm({ ...form, cgpa: e.target.value })} placeholder="9.37" />
        </div>
        <div>
          <label className={labelCls}>Location</label>
          <input className={inputCls} value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
        </div>
        <div>
          <label className={labelCls}>Public Email</label>
          <input type="email" className={inputCls} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <div>
          <label className={labelCls}>Public Phone</label>
          <input className={inputCls} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </div>
        <div>
          <label className={labelCls}>LinkedIn URL</label>
          <input className={inputCls} value={form.linkedinUrl} onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })} placeholder="https://linkedin.com/in/..." />
        </div>
        <div>
          <label className={labelCls}>GitHub URL</label>
          <input className={inputCls} value={form.githubUrl} onChange={(e) => setForm({ ...form, githubUrl: e.target.value })} placeholder="https://github.com/..." />
        </div>
        <div>
          <label className={labelCls}>GitHub Username (for live API)</label>
          <input className={inputCls} value={form.githubUsername} onChange={(e) => setForm({ ...form, githubUsername: e.target.value })} />
        </div>
        <div className="sm:col-span-2 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-5 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Profile Photo URL (or upload)</label>
            <div className="flex gap-2">
              <input className={inputCls} value={form.avatarUrl} onChange={(e) => setForm({ ...form, avatarUrl: e.target.value })} placeholder="/uploads/... or https://..." />
              <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 border border-white/20 px-3 font-mono text-[10px] uppercase text-zinc-200 hover:border-sky-300/60">
                <Upload className="h-3.5 w-3.5" />
                <input type="file" accept="image/*" className="hidden" onChange={(e) => handleUpload('avatarUrl', e.target.files?.[0])} />
              </label>
            </div>
          </div>
          <div>
            <label className={labelCls}>Resume PDF URL (or upload)</label>
            <div className="flex gap-2">
              <input className={inputCls} value={form.resumeUrl} onChange={(e) => setForm({ ...form, resumeUrl: e.target.value })} placeholder="/uploads/... or https://..." />
              <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 border border-white/20 px-3 font-mono text-[10px] uppercase text-zinc-200 hover:border-amber-400/60">
                <Upload className="h-3.5 w-3.5" />
                <input type="file" accept="application/pdf" className="hidden" onChange={(e) => handleUpload('resumeUrl', e.target.files?.[0])} />
              </label>
            </div>
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={saving}
        className="bg-zinc-100 px-6 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-obsidian-950 hover:bg-sky-200 disabled:opacity-60"
      >
        {saving ? 'Saving...' : 'Save Profile'}
      </button>
    </form>
  );
}

function ProjectsManager({
  projects,
  uploadFile,
  onChange,
  onError,
}: {
  projects: Project[];
  uploadFile: (file: File) => Promise<string>;
  onChange: () => Promise<void>;
  onError: (msg: string) => void;
}) {
  const empty = {
    slug: '',
    title: '',
    subtitle: '',
    description: '',
    longDescription: '',
    world: 'FULL_STACK' as ProjectWorld,
    featured: false,
    status: 'Completed',
    imageUrl: '',
    githubUrl: '',
    liveUrl: '',
    technologiesText: '',
    featuresText: '',
    sortOrder: 0,
  };
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(empty);

  const openNew = () => {
    setEditingId(null);
    setForm(empty);
    setFormOpen(true);
  };

  const openEdit = (p: Project) => {
    setEditingId(p.id);
    setForm({
      slug: p.slug,
      title: p.title,
      subtitle: p.subtitle ?? '',
      description: p.description,
      longDescription: p.longDescription ?? '',
      world: p.world,
      featured: p.featured,
      status: p.status,
      imageUrl: p.imageUrl ?? '',
      githubUrl: p.githubUrl ?? '',
      liveUrl: p.liveUrl ?? '',
      technologiesText: p.technologies.join(', '),
      featuresText: p.features.join('\n'),
      sortOrder: p.sortOrder,
    });
    setFormOpen(true);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        slug: form.slug,
        title: form.title,
        subtitle: form.subtitle,
        description: form.description,
        longDescription: form.longDescription,
        world: form.world,
        featured: form.featured,
        status: form.status,
        imageUrl: form.imageUrl,
        githubUrl: form.githubUrl,
        liveUrl: form.liveUrl,
        technologies: form.technologiesText.split(',').map((s) => s.trim()).filter(Boolean),
        features: form.featuresText.split('\n').map((s) => s.trim()).filter(Boolean),
        sortOrder: Number(form.sortOrder) || 0,
      };
      if (editingId) {
        await apiFetch(`/api/admin/projects/${editingId}`, { method: 'PUT', body: JSON.stringify(payload) });
      } else {
        await apiFetch('/api/admin/projects', { method: 'POST', body: JSON.stringify(payload) });
      }
      setFormOpen(false);
      await onChange();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Failed to save project.');
    }
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this project?')) return;
    try {
      await apiFetch(`/api/admin/projects/${id}`, { method: 'DELETE' });
      await onChange();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-semibold text-white">Projects</h2>
        <button type="button" onClick={openNew} className="inline-flex items-center gap-2 bg-zinc-100 px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-obsidian-950 hover:bg-sky-200">
          <Plus className="h-3.5 w-3.5" /> Add Project
        </button>
      </div>

      {formOpen && (
        <form onSubmit={submit} className="glass-panel space-y-4 p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg text-white">{editingId ? 'Edit Project' : 'New Project'}</h3>
            <button type="button" onClick={() => setFormOpen(false)}><X className="h-4 w-4 text-zinc-400" /></button>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div><label className={labelCls}>Title</label><input className={inputCls} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
            <div><label className={labelCls}>Slug (lowercase-hyphens)</label><input className={inputCls} value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} required /></div>
            <div><label className={labelCls}>Subtitle</label><input className={inputCls} value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} /></div>
            <div>
              <label className={labelCls}>World / Category</label>
              <select className={inputCls} value={form.world} onChange={(e) => setForm({ ...form, world: e.target.value as ProjectWorld })}>
                <option value="FULL_STACK">Full Stack</option>
                <option value="DATA_ANALYTICS">Data Analytics</option>
                <option value="HYBRID">Hybrid (Full Stack + BI)</option>
              </select>
            </div>
            <div className="sm:col-span-2"><label className={labelCls}>Short Description</label><textarea rows={2} className={inputCls} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required /></div>
            <div className="sm:col-span-2"><label className={labelCls}>Long Description</label><textarea rows={3} className={inputCls} value={form.longDescription} onChange={(e) => setForm({ ...form, longDescription: e.target.value })} /></div>
            <div><label className={labelCls}>Technologies (comma-separated)</label><input className={inputCls} value={form.technologiesText} onChange={(e) => setForm({ ...form, technologiesText: e.target.value })} /></div>
            <div><label className={labelCls}>Status</label><input className={inputCls} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} /></div>
            <div><label className={labelCls}>GitHub URL</label><input className={inputCls} value={form.githubUrl} onChange={(e) => setForm({ ...form, githubUrl: e.target.value })} /></div>
            <div><label className={labelCls}>Live Demo URL</label><input className={inputCls} value={form.liveUrl} onChange={(e) => setForm({ ...form, liveUrl: e.target.value })} /></div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Screenshot URL (or upload)</label>
              <div className="flex gap-2">
                <input className={inputCls} value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} />
                <label className="inline-flex shrink-0 cursor-pointer items-center border border-white/20 px-3 text-zinc-200 hover:border-sky-300/60">
                  <Upload className="h-3.5 w-3.5" />
                  <input type="file" accept="image/*" className="hidden" onChange={async (e) => {
                    const f = e.target.files?.[0];
                    if (f) {
                      try { const url = await uploadFile(f); setForm((prev) => ({ ...prev, imageUrl: url })); }
                      catch (err) { onError(err instanceof Error ? err.message : 'Upload failed'); }
                    }
                  }} />
                </label>
              </div>
            </div>
            <div className="sm:col-span-2"><label className={labelCls}>Key Features (one per line)</label><textarea rows={3} className={inputCls} value={form.featuresText} onChange={(e) => setForm({ ...form, featuresText: e.target.value })} /></div>
          </div>
          <label className="flex items-center gap-2 text-sm text-zinc-300">
            <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
            Featured project
          </label>
          <button type="submit" className="bg-zinc-100 px-5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-obsidian-950 hover:bg-sky-200">Save Project</button>
        </form>
      )}

      <div className="space-y-3">
        {projects.map((p) => (
          <div key={p.id} className="glass-panel flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-sky-300">{p.world}</span>
              <h3 className="mt-1 font-display text-lg font-semibold text-white">{p.title}</h3>
              <p className="mt-1 text-xs text-zinc-400">{p.technologies.join(' • ')}</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => openEdit(p)} className="border border-white/[0.12] p-2 text-zinc-300 hover:border-white/40"><Pencil className="h-3.5 w-3.5" /></button>
              <button type="button" onClick={() => remove(p.id)} className="border border-white/[0.12] p-2 text-zinc-400 hover:border-red-400/50 hover:text-red-300"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SkillsManager({
  skills,
  onChange,
  onError,
}: {
  skills: Skill[];
  onChange: () => Promise<void>;
  onError: (msg: string) => void;
}) {
  const [form, setForm] = useState({ name: '', world: 'FULL_STACK' as SkillWorld, category: '', description: '', sortOrder: 0 });
  const [editingId, setEditingId] = useState<string | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await apiFetch(`/api/admin/skills/${editingId}`, { method: 'PUT', body: JSON.stringify(form) });
      } else {
        await apiFetch('/api/admin/skills', { method: 'POST', body: JSON.stringify(form) });
      }
      setForm({ name: '', world: 'FULL_STACK', category: '', description: '', sortOrder: 0 });
      setEditingId(null);
      await onChange();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Failed to save skill.');
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="font-display text-2xl font-semibold text-white">Skills (No fake proficiency percentages)</h2>
      <form onSubmit={submit} className="glass-panel grid grid-cols-1 gap-4 p-6 sm:grid-cols-2">
        <div><label className={labelCls}>Skill Name</label><input className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
        <div>
          <label className={labelCls}>World</label>
          <select className={inputCls} value={form.world} onChange={(e) => setForm({ ...form, world: e.target.value as SkillWorld })}>
            <option value="FULL_STACK">Full Stack Development</option>
            <option value="DATA_ANALYTICS">Data Analytics</option>
          </select>
        </div>
        <div><label className={labelCls}>Category</label><input className={inputCls} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Frontend / Backend / Tools & BI" required /></div>
        <div><label className={labelCls}>Sort Order</label><input type="number" className={inputCls} value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} /></div>
        <div className="sm:col-span-2"><label className={labelCls}>Description</label><input className={inputCls} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
        <div className="sm:col-span-2 flex gap-2">
          <button type="submit" className="bg-zinc-100 px-5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-obsidian-950 hover:bg-sky-200">{editingId ? 'Update Skill' : 'Add Skill'}</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setForm({ name: '', world: 'FULL_STACK', category: '', description: '', sortOrder: 0 }); }} className="border border-white/20 px-4 py-2 font-mono text-xs uppercase text-zinc-300">Cancel</button>}
        </div>
      </form>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {skills.map((s) => (
          <div key={s.id} className="glass-panel flex items-center justify-between gap-3 p-4">
            <div>
              <span className={`font-mono text-[9px] uppercase tracking-[0.16em] ${s.world === 'FULL_STACK' ? 'text-sky-300' : 'text-amber-400'}`}>
                {s.world === 'FULL_STACK' ? 'Full Stack' : 'Data Analytics'} / {s.category}
              </span>
              <p className="font-display text-base text-white">{s.name}</p>
            </div>
            <div className="flex gap-1.5">
              <button type="button" onClick={() => { setEditingId(s.id); setForm({ name: s.name, world: s.world, category: s.category, description: s.description ?? '', sortOrder: s.sortOrder }); }} className="border border-white/[0.12] p-1.5 text-zinc-300 hover:border-white/40"><Pencil className="h-3 w-3" /></button>
              <button type="button" onClick={async () => { if (confirm('Delete skill?')) { await apiFetch(`/api/admin/skills/${s.id}`, { method: 'DELETE' }); await onChange(); } }} className="border border-white/[0.12] p-1.5 text-zinc-400 hover:text-red-300"><Trash2 className="h-3 w-3" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ExperienceManager({
  experiences,
  onChange,
  onError,
}: {
  experiences: Experience[];
  onChange: () => Promise<void>;
  onError: (msg: string) => void;
}) {
  const empty = {
    title: '',
    organization: '',
    type: 'VIRTUAL_SIMULATION' as ExperienceType,
    location: '',
    startDate: '',
    endDate: '',
    isCurrent: false,
    description: '',
    highlightsText: '',
    credentialUrl: '',
    sortOrder: 0,
  };
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState<string | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        highlights: form.highlightsText.split('\n').map((s) => s.trim()).filter(Boolean),
      };
      if (editingId) {
        await apiFetch(`/api/admin/experiences/${editingId}`, { method: 'PUT', body: JSON.stringify(payload) });
      } else {
        await apiFetch('/api/admin/experiences', { method: 'POST', body: JSON.stringify(payload) });
      }
      setForm(empty);
      setEditingId(null);
      await onChange();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Failed to save experience.');
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="font-display text-2xl font-semibold text-white">Experience &amp; Simulations</h2>
      <form onSubmit={submit} className="glass-panel grid grid-cols-1 gap-4 p-6 sm:grid-cols-2">
        <div><label className={labelCls}>Title</label><input className={inputCls} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
        <div><label className={labelCls}>Organization</label><input className={inputCls} value={form.organization} onChange={(e) => setForm({ ...form, organization: e.target.value })} required /></div>
        <div>
          <label className={labelCls}>Type</label>
          <select className={inputCls} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as ExperienceType })}>
            <option value="VIRTUAL_SIMULATION">Forage Virtual Simulation</option>
            <option value="INTERNSHIP">Internship</option>
            <option value="WORK_EXPERIENCE">Work Experience</option>
            <option value="ACHIEVEMENT">Achievement</option>
          </select>
        </div>
        <div><label className={labelCls}>Credential URL</label><input className={inputCls} value={form.credentialUrl} onChange={(e) => setForm({ ...form, credentialUrl: e.target.value })} /></div>
        <div><label className={labelCls}>Start Date</label><input className={inputCls} value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} /></div>
        <div><label className={labelCls}>End Date</label><input className={inputCls} value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} /></div>
        <div className="sm:col-span-2"><label className={labelCls}>Description</label><textarea rows={2} className={inputCls} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required /></div>
        <div className="sm:col-span-2"><label className={labelCls}>Highlights (one per line)</label><textarea rows={2} className={inputCls} value={form.highlightsText} onChange={(e) => setForm({ ...form, highlightsText: e.target.value })} /></div>
        <div className="sm:col-span-2 flex gap-2">
          <button type="submit" className="bg-zinc-100 px-5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-obsidian-950 hover:bg-sky-200">{editingId ? 'Update' : 'Add Entry'}</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setForm(empty); }} className="border border-white/20 px-4 py-2 font-mono text-xs uppercase text-zinc-300">Cancel</button>}
        </div>
      </form>

      <div className="space-y-3">
        {experiences.map((exp) => (
          <div key={exp.id} className="glass-panel flex items-center justify-between gap-4 p-5">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-amber-400">{exp.type}</span>
              <h3 className="font-display text-lg text-white">{exp.title}</h3>
              <p className="text-xs text-zinc-400">{exp.organization}</p>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => { setEditingId(exp.id); setForm({ title: exp.title, organization: exp.organization, type: exp.type, location: exp.location ?? '', startDate: exp.startDate ?? '', endDate: exp.endDate ?? '', isCurrent: exp.isCurrent, description: exp.description, highlightsText: exp.highlights.join('\n'), credentialUrl: exp.credentialUrl ?? '', sortOrder: exp.sortOrder }); }} className="border border-white/[0.12] p-2 text-zinc-300"><Pencil className="h-3.5 w-3.5" /></button>
              <button type="button" onClick={async () => { if (confirm('Delete entry?')) { await apiFetch(`/api/admin/experiences/${exp.id}`, { method: 'DELETE' }); await onChange(); } }} className="border border-white/[0.12] p-2 text-zinc-400 hover:text-red-300"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function EducationManager({
  education,
  onChange,
  onError,
}: {
  education: Education[];
  onChange: () => Promise<void>;
  onError: (msg: string) => void;
}) {
  const empty = { degree: '', institution: '', fieldOfStudy: '', score: '', startDate: '', endDate: '', description: '', highlightsText: '', sortOrder: 0 };
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState<string | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        highlights: form.highlightsText.split('\n').map((s) => s.trim()).filter(Boolean),
      };
      if (editingId) {
        await apiFetch(`/api/admin/education/${editingId}`, { method: 'PUT', body: JSON.stringify(payload) });
      } else {
        await apiFetch('/api/admin/education', { method: 'POST', body: JSON.stringify(payload) });
      }
      setForm(empty);
      setEditingId(null);
      await onChange();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Failed to save education.');
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="font-display text-2xl font-semibold text-white">Education</h2>
      <form onSubmit={submit} className="glass-panel grid grid-cols-1 gap-4 p-6 sm:grid-cols-2">
        <div><label className={labelCls}>Degree</label><input className={inputCls} value={form.degree} onChange={(e) => setForm({ ...form, degree: e.target.value })} required /></div>
        <div><label className={labelCls}>Institution</label><input className={inputCls} value={form.institution} onChange={(e) => setForm({ ...form, institution: e.target.value })} required /></div>
        <div><label className={labelCls}>Field of Study</label><input className={inputCls} value={form.fieldOfStudy} onChange={(e) => setForm({ ...form, fieldOfStudy: e.target.value })} /></div>
        <div><label className={labelCls}>Score / CGPA</label><input className={inputCls} value={form.score} onChange={(e) => setForm({ ...form, score: e.target.value })} /></div>
        <div><label className={labelCls}>Start Date</label><input className={inputCls} value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} /></div>
        <div><label className={labelCls}>End Date</label><input className={inputCls} value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} /></div>
        <div className="sm:col-span-2"><label className={labelCls}>Description</label><textarea rows={2} className={inputCls} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
        <div className="sm:col-span-2"><label className={labelCls}>Highlights (one per line)</label><textarea rows={2} className={inputCls} value={form.highlightsText} onChange={(e) => setForm({ ...form, highlightsText: e.target.value })} /></div>
        <div className="sm:col-span-2"><button type="submit" className="bg-zinc-100 px-5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-obsidian-950 hover:bg-sky-200">{editingId ? 'Update' : 'Add Education'}</button></div>
      </form>

      <div className="space-y-3">
        {education.map((edu) => (
          <div key={edu.id} className="glass-panel flex items-center justify-between gap-4 p-5">
            <div>
              <h3 className="font-display text-lg text-white">{edu.degree}</h3>
              <p className="text-xs text-zinc-400">{edu.institution} {edu.score ? `• ${edu.score}` : ''}</p>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => { setEditingId(edu.id); setForm({ degree: edu.degree, institution: edu.institution, fieldOfStudy: edu.fieldOfStudy ?? '', score: edu.score ?? '', startDate: edu.startDate ?? '', endDate: edu.endDate ?? '', description: edu.description ?? '', highlightsText: edu.highlights.join('\n'), sortOrder: edu.sortOrder }); }} className="border border-white/[0.12] p-2 text-zinc-300"><Pencil className="h-3.5 w-3.5" /></button>
              <button type="button" onClick={async () => { if (confirm('Delete education entry?')) { await apiFetch(`/api/admin/education/${edu.id}`, { method: 'DELETE' }); await onChange(); } }} className="border border-white/[0.12] p-2 text-zinc-400 hover:text-red-300"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CertificationsManager({
  certifications,
  documents,
  onChange,
  onError,
}: {
  certifications: Certification[];
  documents: ManagedDocument[];
  onChange: () => Promise<void>;
  onError: (msg: string) => void;
}) {
  const empty = {
    title: '',
    issuer: '',
    issueDate: '',
    credentialId: '',
    credentialUrl: '',
    category: 'Data Analytics',
    description: '',
    documentId: '',
    isApproved: true,
    sortOrder: 0,
  };
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState<string | null>(null);

  const certDocs = documents.filter((d) => d.docType === 'CERTIFICATE' || d.docType === 'OTHER');

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        documentId: form.documentId || null,
        sortOrder: Number(form.sortOrder),
      };
      if (editingId) {
        await apiFetch(`/api/admin/certifications/${editingId}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
      } else {
        await apiFetch('/api/admin/certifications', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
      }
      setForm(empty);
      setEditingId(null);
      await onChange();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Failed to save certification.');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-white">Certifications</h2>
        <p className="mt-1 text-xs text-zinc-400">
          Add verified certifications and Forage simulations. Link uploaded certificate PDFs/images
          from the Documents Vault and toggle public approval.
        </p>
      </div>

      <form onSubmit={submit} className="glass-panel grid grid-cols-1 gap-4 p-6 sm:grid-cols-2">
        <div>
          <label className={labelCls}>Certificate Title</label>
          <input
            className={inputCls}
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
        </div>
        <div>
          <label className={labelCls}>Organization / Issuer</label>
          <input
            className={inputCls}
            value={form.issuer}
            onChange={(e) => setForm({ ...form, issuer: e.target.value })}
            required
          />
        </div>
        <div>
          <label className={labelCls}>Category</label>
          <select
            className={inputCls}
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {CERTIFICATION_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls}>Completion Date (leave blank if unavailable)</label>
          <input
            className={inputCls}
            value={form.issueDate}
            onChange={(e) => setForm({ ...form, issueDate: e.target.value })}
            placeholder="e.g. Jan 2025"
          />
        </div>
        <div>
          <label className={labelCls}>Credential URL (optional)</label>
          <input
            className={inputCls}
            value={form.credentialUrl}
            onChange={(e) => setForm({ ...form, credentialUrl: e.target.value })}
            placeholder="https://..."
          />
        </div>
        <div>
          <label className={labelCls}>Attach Certificate File (from Documents Vault)</label>
          <select
            className={inputCls}
            value={form.documentId}
            onChange={(e) => setForm({ ...form, documentId: e.target.value })}
          >
            <option value="">— No file attached —</option>
            {certDocs.map((d) => (
              <option key={d.id} value={d.id}>
                {d.title} ({d.isApproved ? 'Approved' : 'Private'})
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className={labelCls}>Description (optional)</label>
          <textarea
            rows={2}
            className={inputCls}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>
        <div className="sm:col-span-2">
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs text-zinc-200">
            <input
              type="checkbox"
              checked={form.isApproved}
              onChange={(e) => setForm({ ...form, isApproved: e.target.checked })}
              className="h-4 w-4 accent-emerald-400"
            />
            Approve for Public Display on Portfolio
          </label>
        </div>
        <div className="flex gap-2 sm:col-span-2">
          <button
            type="submit"
            className="bg-zinc-100 px-5 py-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-obsidian-950 hover:bg-sky-200"
          >
            {editingId ? 'Update Certification' : 'Add Certification'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(empty);
              }}
              className="border border-white/20 px-4 py-2 font-mono text-xs uppercase text-zinc-300"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="space-y-3">
        {certifications.length === 0 ? (
          <p className="glass-panel p-6 text-sm text-zinc-500">No certifications added yet.</p>
        ) : (
          certifications.map((c) => (
            <div key={c.id} className="glass-panel flex flex-wrap items-center justify-between gap-4 p-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-base text-white">{c.title}</h3>
                  <span className="border border-amber-400/25 bg-amber-400/[0.06] px-2 py-0.5 font-mono text-[9px] uppercase text-amber-300">
                    {c.category || 'Other'}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 border px-2 py-0.5 font-mono text-[9px] uppercase ${
                      c.isApproved
                        ? 'border-emerald-400/35 bg-emerald-400/[0.08] text-emerald-300'
                        : 'border-zinc-600 bg-zinc-800/60 text-zinc-400'
                    }`}
                  >
                    {c.isApproved ? (
                      <>
                        <ShieldCheck className="h-2.5 w-2.5" /> Public
                      </>
                    ) : (
                      <>
                        <Lock className="h-2.5 w-2.5" /> Hidden
                      </>
                    )}
                  </span>
                </div>
                <p className="mt-1 text-xs text-zinc-400">
                  {c.issuer}
                  {c.issueDate ? ` • ${c.issueDate}` : ''}
                  {c.document ? ` • File: ${c.document.title}` : ''}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(c.id);
                    setForm({
                      title: c.title,
                      issuer: c.issuer,
                      issueDate: c.issueDate ?? '',
                      credentialId: c.credentialId ?? '',
                      credentialUrl: c.credentialUrl ?? '',
                      category: c.category || 'Other',
                      description: c.description ?? '',
                      documentId: c.documentId ?? '',
                      isApproved: Boolean(c.isApproved),
                      sortOrder: c.sortOrder,
                    });
                  }}
                  className="border border-white/[0.12] p-2 text-zinc-300"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    if (confirm('Delete certification?')) {
                      await apiFetch(`/api/admin/certifications/${c.id}`, { method: 'DELETE' });
                      await onChange();
                    }
                  }}
                  className="border border-white/[0.12] p-2 text-zinc-400 hover:text-red-300"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function MessagesManager({
  messages,
  onChange,
  onError,
}: {
  messages: ContactMessage[];
  onChange: () => Promise<void>;
  onError: (msg: string) => void;
}) {
  const toggleRead = async (m: ContactMessage) => {
    try {
      await apiFetch(`/api/admin/messages/${m.id}/read`, {
        method: 'PATCH',
        body: JSON.stringify({ isRead: !m.isRead }),
      });
      await onChange();
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Failed to update message.');
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="font-display text-2xl font-semibold text-white">Contact Submissions</h2>
      {messages.length === 0 ? (
        <div className="glass-panel p-8 text-sm text-zinc-500">No contact messages yet.</div>
      ) : (
        messages.map((m) => (
          <div key={m.id} className={`glass-panel p-6 ${!m.isRead ? 'border-amber-400/40' : ''}`}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  {!m.isRead && <span className="h-2 w-2 bg-amber-400" />}
                  <h3 className="font-display text-lg text-white">{m.name}</h3>
                  <span className="font-mono text-xs text-zinc-400">&lt;{m.email}&gt;</span>
                </div>
                {m.subject && <p className="mt-1 font-mono text-xs text-sky-300">{m.subject}</p>}
                <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-zinc-300">{m.message}</p>
                <p className="mt-3 font-mono text-[10px] text-zinc-500">
                  {new Date(m.createdAt).toLocaleString()}
                </p>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => toggleRead(m)} className="inline-flex items-center gap-1 border border-white/[0.14] px-3 py-1.5 font-mono text-[10px] uppercase text-zinc-300 hover:border-white/40">
                  <Check className="h-3 w-3" /> {m.isRead ? 'Mark Unread' : 'Mark Read'}
                </button>
                <button type="button" onClick={async () => { if (confirm('Delete message?')) { await apiFetch(`/api/admin/messages/${m.id}`, { method: 'DELETE' }); await onChange(); } }} className="border border-white/[0.14] p-1.5 text-zinc-400 hover:text-red-300">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

