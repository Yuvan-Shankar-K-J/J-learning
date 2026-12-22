'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { signOut, useSession } from 'next-auth/react';
import AppSelect from '@/shared/components/AppSelect';
import PasswordInput from '@/shared/components/PasswordInput';
import {
  Users,
  Plus,
  Search,
  LogOut,
  Menu,
  X,
  Trash2,
  Power,
  ShieldCheck,
} from 'lucide-react';

interface LearnerItem {
  id: string;
  username: string;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
  totalXP: number;
  completedReviews: number;
  streakCount: number;
  createdAt: string;
}

export default function OrganizerDashboardPage() {
  const { data: session } = useSession();
  const [learners, setLearners] = useState<LearnerItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'disabled'>('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Create Learner Modal state
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newUsername, setNewUsername] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [createError, setCreateError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  const organizerName = session?.user?.name || 'arthurstarshine';
  const avatarLetter = organizerName.charAt(0).toUpperCase();

  const fetchLearners = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/organizer/users', { cache: 'no-store' });
      if (res.ok) {
        const data = (await res.json()) as { items?: LearnerItem[] };
        setLearners(Array.isArray(data.items) ? data.items : []);
      }
    } catch {
      // ignore transient errors
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchLearners();
  }, [fetchLearners]);

  const filteredLearners = useMemo(() => {
    const q = search.trim().toLowerCase();
    return learners.filter((u) => {
      if (statusFilter === 'active' && !u.isActive) return false;
      if (statusFilter === 'disabled' && u.isActive) return false;
      if (!q) return true;
      return (
        u.name.toLowerCase().includes(q) ||
        u.username.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q)
      );
    });
  }, [learners, search, statusFilter]);

  const handleCreateLearner = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreateError(null);
    setCreating(true);
    try {
      const res = await fetch('/api/organizer/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newName,
          username: newUsername,
          email: newEmail,
          password: newPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        const msg =
          data?.message ||
          data?.error ||
          'Failed to create learner account';
        setCreateError(Array.isArray(msg) ? msg.join(', ') : String(msg));
        setCreating(false);
        return;
      }

      setNewName('');
      setNewUsername('');
      setNewEmail('');
      setNewPassword('');
      setShowCreateModal(false);
      await fetchLearners();
    } catch {
      setCreateError('Network error while creating learner');
    } finally {
      setCreating(false);
    }
  };

  const handleToggleStatus = async (learner: LearnerItem) => {
    try {
      const res = await fetch(`/api/organizer/users/${learner.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !learner.isActive }),
      });
      if (res.ok) {
        setLearners((prev) =>
          prev.map((u) =>
            u.id === learner.id ? { ...u, isActive: !learner.isActive } : u,
          ),
        );
      }
    } catch {
      // ignore
    }
  };

  const handleDeleteLearner = async (learner: LearnerItem) => {
    try {
      const res = await fetch(`/api/organizer/users/${learner.id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setLearners((prev) => prev.filter((u) => u.id !== learner.id));
      }
    } catch {
      // ignore
    }
  };

  const sidebarContent = (isMobile = false) => (
    <aside className="flex flex-col justify-between h-full w-full bg-[#181814] text-white rounded-2xl p-4 shadow-xl border border-white/5 select-none">
      <div className="space-y-6 overflow-y-auto scrollbar-none">
        <div className="flex items-center justify-between px-2 pt-1">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E8633A] text-white flex items-center justify-center font-black text-sm shadow-sm">
              J
            </div>
            <span className="text-base font-extrabold tracking-tight text-white">
              J learning<span className="text-[#E8633A]">.</span>
            </span>
          </div>
          {isMobile && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="space-y-1">
          <p className="px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
            Management
          </p>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-[#E8633A] text-white font-semibold text-sm shadow-sm cursor-pointer"
          >
            <Users className="w-4 h-4 shrink-0" />
            <span>User Management</span>
          </button>
        </div>

        <div className="space-y-1">
          <p className="px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
            Access Control
          </p>
          <div className="px-3 py-2.5 rounded-xl bg-white/5 text-xs text-stone-300 flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#E8633A] shrink-0" />
            <span>RBAC: Organizer Portal</span>
          </div>
        </div>
      </div>

      <div className="pt-4 mt-4 border-t border-white/10 space-y-2">
        <div className="flex items-center gap-3 px-2 py-1.5">
          <div className="w-8 h-8 rounded-full bg-stone-800 border border-white/10 flex items-center justify-center text-xs font-bold text-[#E8633A] shrink-0">
            {avatarLetter}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-white truncate">
              {organizerName}
            </p>
            <p className="text-[11px] text-stone-400 truncate">Organizer</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => signOut({ callbackUrl: '/login' })}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-stone-400 hover:text-white hover:bg-white/5 transition cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Sign out</span>
        </button>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#D6D6D8] via-[#E4E4E6] to-[#C8C8CC] text-[#181814] p-2.5 sm:p-4 lg:p-5">
      {/* Mobile Slide-Over Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 w-72 max-w-[85vw] p-3 h-full">
            {sidebarContent(true)}
          </div>
        </div>
      )}

      <div className="mx-auto max-w-[1440px] flex items-start gap-4 lg:gap-5">
        {/* Desktop Floating Sidebar */}
        <div className="hidden lg:block w-64 shrink-0 sticky top-5 h-[calc(100vh-2.5rem)]">
          {sidebarContent(false)}
        </div>

        {/* Right Main Column */}
        <div className="flex-1 min-w-0 flex flex-col gap-4">
          {/* Top White Header */}
          <header className="bg-white/95 rounded-2xl border border-stone-200/80 shadow-sm px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                className="lg:hidden p-2 rounded-xl border border-stone-200 text-[#181814] hover:bg-stone-100 cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <h1 className="text-sm sm:text-base font-bold text-[#181814] truncate">
                  Learner management
                </h1>
                <p className="text-xs text-stone-500 truncate">
                  Learner directory &amp; credential provisioning
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F5F5F6] border border-stone-200/80 shrink-0">
              <span className="w-6 h-6 rounded-md bg-[#E8633A] text-white text-xs font-bold flex items-center justify-center">
                {avatarLetter}
              </span>
              <span className="hidden sm:inline text-xs font-medium text-[#181814]">
                {organizerName}
              </span>
              <button
                type="button"
                onClick={() => signOut({ callbackUrl: '/login' })}
                title="Sign out"
                className="p-1 rounded-md text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          </header>

          {/* Directory Card */}
          <main className="bg-white/95 rounded-2xl border border-stone-200/80 shadow-sm p-4 sm:p-6 space-y-5">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 flex-1">
                <div className="relative flex-1 max-w-xs">
                  <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search learners..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-stone-200 bg-[#F5F5F6] text-xs text-[#181814] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#E8633A]"
                  />
                </div>
                <AppSelect
                  ariaLabel="Filter by status"
                  size="sm"
                  value={statusFilter}
                  onChange={(val) =>
                    setStatusFilter(val as 'all' | 'active' | 'disabled')
                  }
                  options={[
                    { value: 'all', label: 'All' },
                    { value: 'active', label: 'Active' },
                    { value: 'disabled', label: 'Disabled' },
                  ]}
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  setCreateError(null);
                  setShowCreateModal(true);
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#E8633A] hover:bg-[#D5552E] text-white font-semibold text-xs shadow-sm transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Create learner</span>
              </button>
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-stone-100 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                    <th className="py-3 px-3">No.</th>
                    <th className="py-3 px-3">Learner</th>
                    <th className="py-3 px-3">Email</th>
                    <th className="py-3 px-3">XP</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 text-sm">
                  {loading ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="py-10 text-center text-xs text-stone-400"
                      >
                        Loading learners...
                      </td>
                    </tr>
                  ) : filteredLearners.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="py-10 text-center text-xs text-stone-400"
                      >
                        No learner accounts yet. Click &ldquo;+ Create learner&rdquo; to add one.
                      </td>
                    </tr>
                  ) : (
                    filteredLearners.map((learner, index) => (
                      <tr
                        key={learner.id}
                        className="hover:bg-[#F5F5F6] transition"
                      >
                        <td className="py-3.5 px-3 text-xs font-medium text-stone-400">
                          {String(index + 1).padStart(2, '0')}
                        </td>
                        <td className="py-3.5 px-3">
                          <div className="font-semibold text-[#181814]">
                            {learner.name}
                          </div>
                          <div className="text-xs text-stone-400">
                            @{learner.username}
                          </div>
                        </td>
                        <td className="py-3.5 px-3 text-xs text-stone-600">
                          {learner.email}
                        </td>
                        <td className="py-3.5 px-3 text-xs font-semibold text-[#181814]">
                          {learner.totalXP} XP
                        </td>
                        <td className="py-3.5 px-3">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                              learner.isActive
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-stone-100 text-stone-500'
                            }`}
                          >
                            {learner.isActive ? 'Active' : 'Disabled'}
                          </span>
                        </td>
                        <td className="py-3.5 px-3 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleToggleStatus(learner)}
                              title={
                                learner.isActive
                                  ? 'Disable account'
                                  : 'Enable account'
                              }
                              className="p-1.5 rounded-lg border border-stone-200 text-stone-500 hover:text-[#181814] hover:bg-stone-50 cursor-pointer"
                            >
                              <Power className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteLearner(learner)}
                              title="Delete learner"
                              className="p-1.5 rounded-lg border border-stone-200 text-stone-500 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-3">
              {loading ? (
                <p className="py-8 text-center text-xs text-stone-400">
                  Loading learners...
                </p>
              ) : filteredLearners.length === 0 ? (
                <p className="py-8 text-center text-xs text-stone-400">
                  No learner accounts yet. Tap &ldquo;Create learner&rdquo; to add one.
                </p>
              ) : (
                filteredLearners.map((learner) => (
                  <div
                    key={learner.id}
                    className="rounded-xl border border-stone-200/80 bg-[#F5F5F6] p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-[#181814] truncate">
                          {learner.name}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            learner.isActive
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-stone-200 text-stone-600'
                          }`}
                        >
                          {learner.isActive ? 'Active' : 'Disabled'}
                        </span>
                      </div>
                      <p className="text-xs text-stone-500 truncate">
                        @{learner.username} · {learner.totalXP} XP
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(learner)}
                        className="p-2 rounded-lg border border-stone-200 bg-white text-stone-600 cursor-pointer"
                      >
                        <Power className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteLearner(learner)}
                        className="p-2 rounded-lg border border-stone-200 bg-white text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </main>
        </div>
      </div>

      {/* Create Learner Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="w-full max-w-md bg-white rounded-2xl border border-stone-200 shadow-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-[#181814]">
                  Create learner credentials
                </h2>
                <p className="text-xs text-stone-500">
                  New account will be assigned the LEARNER role
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateLearner} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  Display name
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Tanaka Kenji"
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-200 bg-[#F5F5F6] text-sm focus:outline-none focus:ring-2 focus:ring-[#E8633A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  Username
                </label>
                <input
                  type="text"
                  required
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  placeholder="e.g. kenji_learner"
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-200 bg-[#F5F5F6] text-sm focus:outline-none focus:ring-2 focus:ring-[#E8633A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  Email (optional)
                </label>
                <input
                  type="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="kenji@example.com"
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-200 bg-[#F5F5F6] text-sm focus:outline-none focus:ring-2 focus:ring-[#E8633A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  Password (min 6 characters)
                </label>
                <PasswordInput
                  id="new-learner-password"
                  name="new-password"
                  required
                  minLength={6}
                  value={newPassword}
                  onChange={setNewPassword}
                  placeholder="Enter password"
                  autoComplete="new-password"
                  className="rounded-xl bg-[#F5F5F6] py-2"
                />
              </div>

              {createError && (
                <div className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-medium text-red-700">
                  {createError}
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-xl border border-stone-200 text-xs font-semibold text-stone-600 hover:bg-stone-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="px-4 py-2 rounded-xl bg-[#E8633A] hover:bg-[#D5552E] text-white text-xs font-semibold shadow-sm cursor-pointer disabled:opacity-60"
                >
                  {creating ? 'Creating...' : 'Create account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
