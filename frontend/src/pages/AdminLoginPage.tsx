import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { apiFetch, ApiError, setStoredToken } from '../api/client';
import type { AdminUser } from '../types/portfolio';

export function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await apiFetch<{ token: string; user: AdminUser }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      setStoredToken(res.token);
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Unable to reach authentication server.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="hairline-grid flex min-h-screen flex-col items-center justify-center bg-obsidian-950 px-5 py-12">
      <div className="w-full max-w-md">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-zinc-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio
        </Link>

        <div className="glass-panel p-8 sm:p-10">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center border border-sky-300/35 bg-sky-300/[0.08] text-sky-300">
              <Lock className="h-4 w-4" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-semibold text-white">Admin Console</h1>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                My Digital Universe CMS
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full border border-white/[0.12] bg-obsidian-950/80 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 outline-none focus:border-sky-300/70"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-white/[0.12] bg-obsidian-950/80 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 outline-none focus:border-sky-300/70"
              />
            </div>

            {error && (
              <div className="border border-red-400/35 bg-red-400/10 px-4 py-3 text-xs text-red-200">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 bg-zinc-100 px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-obsidian-950 transition-colors hover:bg-sky-200 disabled:opacity-60"
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 flex items-center gap-2 border-t border-white/[0.08] pt-5 font-mono text-[10px] text-zinc-500">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            Protected by bcrypt hashing, JWT cookies &amp; Zod validation.
          </div>
        </div>
      </div>
    </div>
  );
}

