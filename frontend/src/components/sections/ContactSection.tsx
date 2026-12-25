import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { apiFetch, ApiError } from '../../api/client';
import type { Profile } from '../../types/portfolio';

interface ContactSectionProps {
  profile: Profile | null;
}

export function ContactSection({ profile }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setSubmitting(true);

    try {
      const res = await apiFetch<{ message: string }>('/api/contact', {
        method: 'POST',
        body: JSON.stringify({
          name,
          email,
          subject: subject.trim() || undefined,
          message,
        }),
      });
      setSuccessMsg(res.message);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      if (err instanceof ApiError) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg('Unable to send message right now. Please try again later.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="07"
            eyebrow="Contact"
            title="Start a Conversation"
            description="Open to internships, full-stack collaborations, and data analytics projects. Every submission is securely saved to PostgreSQL."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Verified contact details */}
          <Reveal className="space-y-4 lg:col-span-5" delay={0.06}>
            <div className="glass-panel p-7">
              <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                Direct Channels
              </p>

              <div className="space-y-5">
                {profile?.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    className="group flex items-start gap-4 text-zinc-300 transition-colors hover:text-white"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                        Email
                      </p>
                      <p className="mt-0.5 text-sm break-all">{profile.email}</p>
                    </div>
                  </a>
                )}

                {profile?.phone && (
                  <a
                    href={`tel:${profile.phone}`}
                    className="group flex items-start gap-4 text-zinc-300 transition-colors hover:text-white"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                        Phone
                      </p>
                      <p className="mt-0.5 text-sm">{profile.phone}</p>
                    </div>
                  </a>
                )}

                <div className="flex items-start gap-4 text-zinc-300">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                      College
                    </p>
                    <p className="mt-0.5 text-sm">
                      {profile?.college || 'G. H. Raisoni SkillTech University'}
                    </p>
                  </div>
                </div>

                {profile?.location && (
                  <div className="flex items-start gap-4 text-zinc-300">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                        Location
                      </p>
                      <p className="mt-0.5 text-sm">{profile.location}</p>
                    </div>
                  </div>
                )}

                {!profile?.email && !profile?.phone && (
                  <p className="border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-zinc-500">
                    Personal email, phone number, LinkedIn, and GitHub links can be configured in the Admin Dashboard.
                  </p>
                )}
              </div>

              {(profile?.linkedinUrl || profile?.githubUrl) && (
                <div className="mt-7 flex flex-wrap gap-3 border-t border-white/[0.08] pt-6">
                  {profile.linkedinUrl && (
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 border border-white/[0.12] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-200 hover:border-sky-300/50 hover:text-white"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                      LinkedIn
                    </a>
                  )}
                  {profile.githubUrl && (
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 border border-white/[0.12] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-200 hover:border-white/40 hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  )}
                </div>
              )}
            </div>
          </Reveal>

          {/* PostgreSQL-backed contact form */}
          <Reveal className="lg:col-span-7" delay={0.12}>
            <form onSubmit={handleSubmit} className="glass-panel p-7 sm:p-9">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    minLength={2}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full border border-white/[0.12] bg-obsidian-950/70 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors focus:border-sky-300/70"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border border-white/[0.12] bg-obsidian-950/70 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors focus:border-sky-300/70"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship opportunity, collaboration, or inquiry"
                  className="w-full border border-white/[0.12] bg-obsidian-950/70 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors focus:border-sky-300/70"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  required
                  minLength={10}
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message..."
                  className="w-full resize-y border border-white/[0.12] bg-obsidian-950/70 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors focus:border-sky-300/70"
                />
              </div>

              {errorMsg && (
                <div className="mt-5 border border-red-400/35 bg-red-400/10 px-4 py-3 text-sm text-red-200">
                  {errorMsg}
                </div>
              )}

              {successMsg && (
                <div className="mt-5 flex items-center gap-2.5 border border-emerald-400/35 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  {successMsg}
                </div>
              )}

              <div className="mt-6 flex items-center justify-between gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                  Stored securely in PostgreSQL
                </span>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2.5 bg-zinc-100 px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-obsidian-950 transition-colors hover:bg-sky-200 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? 'Sending...' : 'Send Message'}
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

