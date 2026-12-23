'use client';

import React, { useEffect, useState } from 'react';
import { signIn, useSession } from 'next-auth/react';
import { z } from 'zod';
import { LogIn, User } from 'lucide-react';
import PasswordInput from '@/shared/components/PasswordInput';

const REMEMBER_STORAGE_KEY = 'jlearning_remembered_login';

const LoginSchema = z.object({
  username: z.string().trim().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
});

export default function LoginPage() {
  const { data: session, status } = useSession();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (status === 'authenticated') {
      const role = (session?.user as { role?: string } | undefined)?.role;
      window.location.replace(role === 'ORGANIZER' ? '/organizer' : '/');
    }
  }, [status, session]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(REMEMBER_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          username?: string;
          password?: string;
        };
        if (parsed.username) setUsername(parsed.username);
        if (parsed.password) setPassword(parsed.password);
        setRememberMe(true);
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsed = LoginSchema.safeParse({ username, password });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || 'Invalid credentials');
      return;
    }

    setLoading(true);
    try {
      const res = await signIn('credentials', {
        username: parsed.data.username,
        password: parsed.data.password,
        redirect: false,
      });

      if (!res || res.error) {
        setError('Invalid username or password');
        setLoading(false);
        return;
      }

      try {
        if (rememberMe) {
          localStorage.setItem(
            REMEMBER_STORAGE_KEY,
            JSON.stringify({
              username: parsed.data.username,
              password: parsed.data.password,
            }),
          );
        } else {
          localStorage.removeItem(REMEMBER_STORAGE_KEY);
        }
      } catch {
        // Ignore storage write errors
      }

      const sessionRes = await fetch('/api/auth/session', {
        cache: 'no-store',
      });
      const sessionData = sessionRes.ok
        ? ((await sessionRes.json()) as { user?: { role?: string } })
        : null;
      const target =
        sessionData?.user?.role === 'ORGANIZER' ? '/organizer' : '/';

      window.location.replace(target);
    } catch {
      setError('Unable to sign in right now. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F3EAE0] lg:bg-gradient-to-br lg:from-[#D6D6D8] lg:via-[#E4E4E6] lg:to-[#C8C8CC] px-4 py-8 flex items-center justify-center">
      <div className="w-full max-w-[420px] space-y-4">
        {/* Brand Header Pill */}
        <div className="bg-[#8C8625] lg:bg-gradient-to-r lg:from-[#3E3E40] lg:to-[#262628] text-white rounded-[24px] px-5 py-4 shadow-lg flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#FBF7F2] text-[#181814] lg:bg-[#E8633A] lg:text-white flex items-center justify-center font-black text-base shadow-sm">
              J
            </div>
            <div>
              <span className="text-base font-extrabold tracking-tight block leading-tight">
                J learning<span className="text-[#DFD89E] lg:text-[#E8633A]">.</span>
              </span>
              <span className="text-[11px] text-white/80 lg:text-stone-300 block">
                Japanese Learning Workspace
              </span>
            </div>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/15 text-white">
            N5–N1
          </span>
        </div>

        {/* Clean Sign-In Card */}
        <div className="bg-[#FBF7F2] lg:bg-[#F5F5F6] rounded-[28px] border border-stone-300/60 lg:border-white/80 shadow-xl p-6 sm:p-8">
          <div className="mb-6">
            <h1 className="text-2xl font-extrabold text-[#181814] tracking-tight">
              Sign in
            </h1>
            <p className="text-xs text-stone-500 mt-1">
              Enter your credentials to continue to J learning
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="username"
                className="block text-xs font-semibold text-stone-600 mb-1.5"
              >
                Username
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-stone-200 bg-white text-sm text-[#181814] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#EA7E56] lg:focus:ring-[#E8633A] transition"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-xs font-semibold text-stone-600 mb-1.5"
              >
                Password
              </label>
              <PasswordInput
                id="password"
                name="password"
                value={password}
                onChange={setPassword}
                placeholder="Enter your password"
              />
            </div>

            <div className="flex items-center justify-between pt-0.5">
              <label className="inline-flex items-center gap-2 text-xs font-medium text-stone-600 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-stone-300 accent-[#E8633A] cursor-pointer"
                />
                <span>Remember me</span>
              </label>
            </div>

            {error && (
              <div className="rounded-2xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#EA7E56] hover:bg-[#DF6F46] lg:bg-[#E8633A] lg:hover:bg-[#D5552E] text-white font-bold text-sm shadow-sm transition disabled:opacity-60 cursor-pointer mt-2"
            >
              <LogIn className="w-4 h-4" />
              <span>{loading ? 'Signing in...' : 'Sign in'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
