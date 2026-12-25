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
    <div className="hairline-grid flex min-h-screen flex-col items-center justify-center bg-paper px-5 py-12">
      <div className="w-full max-w-md">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio
        </Link>

        <div className="editorial-card p-8 shadow-editorial sm:p-10">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center border border-accent/40 bg-accent/10 text-accent">
              <Lock className="h-4 w-4" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-semibold text-ink">Admin Console</h1>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Editorial Portfolio CMS
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-muted"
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
                className="w-full border border-rule bg-surface px-4 py-3 text-sm text-ink outline-none focus:border-slateEd"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-muted"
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
                className="w-full border border-rule bg-surface px-4 py-3 text-sm text-ink outline-none focus:border-slateEd"
              />
            </div>

            {error && (
              <div className="border border-red-300/40 bg-red-300/10 px-4 py-3 text-xs text-red-200">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-editorial-primary flex w-full items-center justify-center gap-2 px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.16em] disabled:opacity-60"
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 flex items-center gap-2 border-t border-rule pt-5 font-mono text-[10px] text-muted">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
            Protected by bcrypt hashing, JWT cookies &amp; Zod validation.
          </div>
        </div>
      </div>
    </div>
  );
}
