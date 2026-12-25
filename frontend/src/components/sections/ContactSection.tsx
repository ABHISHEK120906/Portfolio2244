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
    <section id="contact" className="hairline-grid relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionHeader
            index="09"
            eyebrow="Contact"
            title="Start a Conversation."
            description="Open to internships, full-stack collaborations, and data analytics opportunities. Messages are stored securely in PostgreSQL."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5" delay={0.05}>
            <div className="border border-rule bg-surface p-7 sm:p-8">
              <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                Direct Channels
              </p>

              <div className="space-y-5">
                {profile?.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-start gap-3.5 text-ink hover:underline"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">
                        Email
                      </p>
                      <p className="mt-0.5 break-all text-sm font-medium">{profile.email}</p>
                    </div>
                  </a>
                )}

                {profile?.phone && (
                  <a
                    href={`tel:${profile.phone}`}
                    className="flex items-start gap-3.5 text-ink hover:underline"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">
                        Phone
                      </p>
                      <p className="mt-0.5 text-sm font-medium">{profile.phone}</p>
                    </div>
                  </a>
                )}

                <div className="flex items-start gap-3.5 text-ink">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-subtle" />
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">
                      University
                    </p>
                    <p className="mt-0.5 text-sm">
                      {profile?.college || 'G. H. Raisoni SkillTech University'}
                    </p>
                  </div>
                </div>

                {profile?.location && (
                  <div className="flex items-start gap-3.5 text-ink">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-subtle" />
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">
                        Location
                      </p>
                      <p className="mt-0.5 text-sm">{profile.location}</p>
                    </div>
                  </div>
                )}
              </div>

              {(profile?.linkedinUrl || profile?.githubUrl) && (
                <div className="mt-7 flex flex-wrap gap-2.5 border-t border-rule pt-6">
                  {profile.linkedinUrl && (
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-editorial-secondary inline-flex items-center gap-2 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em]"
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
                      className="btn-editorial-secondary inline-flex items-center gap-2 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  )}
                </div>
              )}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.1}>
            <form onSubmit={handleSubmit} className="border border-rule bg-surface p-7 sm:p-9">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-subtle"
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
                    className="w-full border border-rule bg-surface px-4 py-3 text-sm text-ink outline-none focus:border-ink"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-subtle"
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
                    className="w-full border border-rule bg-surface px-4 py-3 text-sm text-ink outline-none focus:border-ink"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-subtle"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship opportunity, collaboration, or inquiry"
                  className="w-full border border-rule bg-surface px-4 py-3 text-sm text-ink outline-none focus:border-ink"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-subtle"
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
                  className="w-full resize-y border border-rule bg-surface px-4 py-3 text-sm text-ink outline-none focus:border-ink"
                />
              </div>

              {errorMsg && (
                <div className="mt-5 border border-ink bg-paper px-4 py-3 text-xs text-ink">
                  {errorMsg}
                </div>
              )}

              {successMsg && (
                <div className="mt-5 flex items-center gap-2.5 border border-ink bg-ink px-4 py-3 text-xs text-surface">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  {successMsg}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                  Stored securely in PostgreSQL
                </span>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-editorial-primary inline-flex items-center gap-2 px-6 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.15em] disabled:opacity-60"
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
