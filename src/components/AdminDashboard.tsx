import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import type { Session } from '@supabase/supabase-js';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MailCheck,
  MailOpen,
  RefreshCw,
  Reply,
  Search,
  Trash2,
} from 'lucide-react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import {
  deleteContactMessage,
  fetchContactMessages,
  updateContactMessageStatus,
} from '../services/contactService';
import type { ContactMessage, MessageStatus } from '../types/contact';
import {
  buildReplyMailtoHref,
  computeMessageStats,
  formatMessageDate,
} from '../utils/validation';

interface AdminDashboardProps {
  onBackToPortfolio: () => void;
}

type StatusFilter = 'All' | MessageStatus;
type SortOrder = 'newest' | 'oldest';

const STATUS_BADGE_STYLES: Record<MessageStatus, string> = {
  Unread: 'border-amber-200 bg-amber-50 text-amber-800',
  Read: 'border-zinc-200 bg-zinc-100 text-zinc-700',
  Replied: 'border-emerald-200 bg-emerald-50 text-emerald-800',
};

export default function AdminDashboard({ onBackToPortfolio }: AdminDashboardProps) {
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [sortOrder, setSortOrder] = useState<SortOrder>('newest');

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [confirmDeleteMessage, setConfirmDeleteMessage] = useState<ContactMessage | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setAuthLoading(false);
      return;
    }

    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (mounted) {
        setSession(data.session ?? null);
        setAuthLoading(false);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (mounted) {
        setSession(nextSession);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const loadMessages = useCallback(async () => {
    if (!session) {
      return;
    }
    setLoadingMessages(true);
    setDataError(null);
    try {
      const records = await fetchContactMessages();
      setMessages(records);
      setSelectedId((prev) => {
        if (prev && records.some((item) => item.id === prev)) {
          return prev;
        }
        return records[0]?.id ?? null;
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to load messages.';
      setDataError(msg);
    } finally {
      setLoadingMessages(false);
    }
  }, [session]);

  useEffect(() => {
    if (session) {
      void loadMessages();
    } else {
      setMessages([]);
      setSelectedId(null);
    }
  }, [session, loadMessages]);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase || loggingIn) {
      return;
    }

    const email = loginEmail.trim();
    if (!email || !loginPassword) {
      setLoginError('Please enter both your admin email and password.');
      return;
    }

    setLoggingIn(true);
    setLoginError(null);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password: loginPassword,
      });
      if (error) {
        setLoginError(error.message || 'Invalid admin credentials.');
      } else {
        setLoginPassword('');
      }
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Sign-in failed.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleSignOut = async () => {
    if (!supabase) {
      return;
    }
    await supabase.auth.signOut();
    setMessages([]);
    setSelectedId(null);
  };

  const handleStatusChange = async (message: ContactMessage, nextStatus: MessageStatus) => {
    if (message.status === nextStatus || updatingId === message.id) {
      return;
    }
    setUpdatingId(message.id);
    setDataError(null);
    try {
      const updated = await updateContactMessageStatus(message.id, nextStatus);
      setMessages((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Failed to update message status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleSelectMessage = async (message: ContactMessage) => {
    setSelectedId(message.id);
    if (message.status === 'Unread') {
      await handleStatusChange(message, 'Read');
    }
  };

  const handleReplyClick = async (message: ContactMessage) => {
    if (message.status !== 'Replied') {
      await handleStatusChange(message, 'Replied');
    }
  };

  const handleDeleteConfirmed = async () => {
    if (!confirmDeleteMessage || deletingId) {
      return;
    }
    const targetId = confirmDeleteMessage.id;
    setDeletingId(targetId);
    setDataError(null);
    try {
      await deleteContactMessage(targetId);
      setMessages((prev) => {
        const next = prev.filter((item) => item.id !== targetId);
        if (selectedId === targetId) {
          setSelectedId(next[0]?.id ?? null);
        }
        return next;
      });
      setConfirmDeleteMessage(null);
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Failed to delete message.');
    } finally {
      setDeletingId(null);
    }
  };

  const stats = useMemo(() => computeMessageStats(messages), [messages]);

  const filteredMessages = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = messages.filter((item) => {
      if (statusFilter !== 'All' && item.status !== statusFilter) {
        return false;
      }
      if (!query) {
        return true;
      }
      return (
        item.full_name.toLowerCase().includes(query) ||
        item.email.toLowerCase().includes(query) ||
        item.subject.toLowerCase().includes(query)
      );
    });

    return [...filtered].sort((a, b) => {
      const timeA = new Date(a.created_at).getTime();
      const timeB = new Date(b.created_at).getTime();
      return sortOrder === 'newest' ? timeB - timeA : timeA - timeB;
    });
  }, [messages, searchQuery, statusFilter, sortOrder]);

  const selectedMessage = useMemo(
    () => messages.find((item) => item.id === selectedId) ?? null,
    [messages, selectedId]
  );

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAFAFA] text-zinc-700">
        <div className="flex items-center gap-2.5 text-sm">
          <Loader2 className="h-4 w-4 animate-spin text-[#1E3A8A]" />
          <span>Checking admin session...</span>
        </div>
      </div>
    );
  }

  if (!isSupabaseConfigured) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] px-6 py-16 text-[#09090B]">
        <div className="mx-auto max-w-lg rounded-2xl border border-zinc-200 bg-white p-8">
          <button
            type="button"
            onClick={onBackToPortfolio}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-950 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio</span>
          </button>

          <div className="mt-6 flex items-center gap-2.5 text-amber-700">
            <AlertCircle className="h-5 w-5" />
            <h1 className="font-display text-xl font-bold text-zinc-950">
              Supabase Configuration Required
            </h1>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-zinc-600">
            Add your Supabase project credentials to <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs">.env.local</code> to enable the database-connected contact form and admin dashboard:
          </p>

          <pre className="mt-4 overflow-x-auto rounded-xl border border-zinc-200 bg-zinc-950 p-4 font-mono text-xs text-zinc-100">
{`VITE_SUPABASE_URL="https://your-project.supabase.co"
VITE_SUPABASE_ANON_KEY="your-anon-key"`}
          </pre>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex min-h-screen flex-col justify-center bg-[#FAFAFA] px-6 py-12 text-[#09090B]">
        <div className="mx-auto w-full max-w-md rounded-2xl border border-zinc-200/90 bg-white p-8 shadow-xs">
          <button
            type="button"
            onClick={onBackToPortfolio}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-950 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio</span>
          </button>

          <div className="mt-6 flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#09090B] text-white">
              <Lock className="h-4 w-4" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold tracking-tight text-zinc-950">
                Admin Messages Login
              </h1>
              <p className="text-xs text-zinc-500">
                Sign in with your Supabase administrator account.
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            {loginError && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                <span>{loginError}</span>
              </div>
            )}

            <div>
              <label htmlFor="admin-email" className="block text-xs font-medium text-zinc-800">
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@example.com"
                className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-xs font-medium text-zinc-800">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter your password"
                className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
              />
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#09090B] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E3A8A] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
            >
              {loggingIn ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <span>Sign In to Dashboard</span>
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#09090B]">
      <header className="sticky top-0 z-30 border-b border-zinc-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onBackToPortfolio}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Portfolio</span>
            </button>
            <div>
              <h1 className="font-display text-lg font-bold tracking-tight text-zinc-950">
                Admin Messages
              </h1>
              <p className="text-xs text-zinc-500">
                Signed in as <span className="font-medium text-zinc-700">{session.user.email}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadMessages()}
              disabled={loadingMessages}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 disabled:opacity-60 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loadingMessages ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>

            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#09090B] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#1E3A8A] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        {/* Dashboard Statistics */}
        <section aria-label="Message statistics" className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-2xl border border-zinc-200/90 bg-white p-4">
            <div className="flex items-center justify-between text-xs text-zinc-500">
              <span>Total Messages</span>
              <Inbox className="h-4 w-4 text-zinc-400" />
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-zinc-950">{stats.total}</p>
          </div>

          <div className="rounded-2xl border border-zinc-200/90 bg-white p-4">
            <div className="flex items-center justify-between text-xs text-zinc-500">
              <span>Unread</span>
              <Mail className="h-4 w-4 text-amber-600" />
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-amber-700">{stats.unread}</p>
          </div>

          <div className="rounded-2xl border border-zinc-200/90 bg-white p-4">
            <div className="flex items-center justify-between text-xs text-zinc-500">
              <span>Read</span>
              <MailOpen className="h-4 w-4 text-zinc-500" />
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-zinc-900">{stats.read}</p>
          </div>

          <div className="rounded-2xl border border-zinc-200/90 bg-white p-4">
            <div className="flex items-center justify-between text-xs text-zinc-500">
              <span>Replied</span>
              <MailCheck className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-emerald-700">{stats.replied}</p>
          </div>
        </section>

        {dataError && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
            <span>{dataError}</span>
          </div>
        )}

        {/* Search, Filter & Sort Controls */}
        <section className="mt-6 flex flex-col gap-3 rounded-2xl border border-zinc-200/90 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, email, or subject..."
              aria-label="Search messages"
              className="w-full rounded-lg border border-zinc-200 bg-[#FAFAFA] py-2 pr-3 pl-9 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#1E3A8A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
              className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 focus:border-[#1E3A8A] focus:outline-none"
            >
              <option value="All">All Statuses</option>
              <option value="Unread">Unread</option>
              <option value="Read">Read</option>
              <option value="Replied">Replied</option>
            </select>

            <select
              aria-label="Sort messages"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as SortOrder)}
              className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 focus:border-[#1E3A8A] focus:outline-none"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>
        </section>

        {/* Master-Detail Message View */}
        <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Message List */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-zinc-200/90 bg-white">
              <div className="border-b border-zinc-200/80 px-4 py-3 text-xs font-medium text-zinc-500">
                Showing {filteredMessages.length} of {messages.length} messages
              </div>

              {loadingMessages && messages.length === 0 ? (
                <div className="flex items-center justify-center gap-2 py-16 text-sm text-zinc-500">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Loading messages...</span>
                </div>
              ) : filteredMessages.length === 0 ? (
                <div className="px-6 py-16 text-center">
                  <Inbox className="mx-auto h-8 w-8 text-zinc-300" />
                  <p className="mt-3 text-sm font-medium text-zinc-800">No messages found</p>
                  <p className="mt-1 text-xs text-zinc-500">
                    {messages.length === 0
                      ? 'Visitor inquiries submitted through your portfolio will appear here.'
                      : 'Try clearing your search or status filter.'}
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-zinc-200/80 max-h-[600px] overflow-y-auto">
                  {filteredMessages.map((msg) => {
                    const isSelected = msg.id === selectedId;
                    const isUnread = msg.status === 'Unread';

                    return (
                      <li key={msg.id}>
                        <button
                          type="button"
                          onClick={() => void handleSelectMessage(msg)}
                          className={`w-full px-4 py-4 text-left transition-colors cursor-pointer ${
                            isSelected ? 'bg-[#1E3A8A]/5' : 'hover:bg-zinc-50'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p
                              className={`truncate text-sm ${
                                isUnread ? 'font-bold text-zinc-950' : 'font-medium text-zinc-800'
                              }`}
                            >
                              {msg.full_name}
                            </p>
                            <span
                              className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                                STATUS_BADGE_STYLES[msg.status]
                              }`}
                            >
                              {msg.status}
                            </span>
                          </div>

                          <p className="mt-0.5 truncate text-xs text-zinc-500">{msg.email}</p>
                          <p
                            className={`mt-1.5 truncate text-xs ${
                              isUnread ? 'font-semibold text-zinc-900' : 'text-zinc-700'
                            }`}
                          >
                            {msg.subject}
                          </p>
                          <p className="mt-1.5 font-mono text-[11px] text-zinc-400">
                            {formatMessageDate(msg.created_at)}
                          </p>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>

          {/* Message Detail Pane */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-zinc-200/90 bg-white p-6">
              {selectedMessage ? (
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-zinc-200/80 pb-5">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h2 className="font-display text-xl font-bold text-zinc-950">
                          {selectedMessage.subject}
                        </h2>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                            STATUS_BADGE_STYLES[selectedMessage.status]
                          }`}
                        >
                          {selectedMessage.status}
                        </span>
                      </div>

                      <div className="mt-2 space-y-1 text-xs text-zinc-600">
                        <p>
                          From:{' '}
                          <span className="font-medium text-zinc-950">
                            {selectedMessage.full_name}
                          </span>{' '}
                          &lt;
                          <a
                            href={`mailto:${selectedMessage.email}`}
                            className="text-[#1E3A8A] hover:underline"
                          >
                            {selectedMessage.email}
                          </a>
                          &gt;
                        </p>
                        <p>
                          Received:{' '}
                          <span className="font-mono text-zinc-700">
                            {formatMessageDate(selectedMessage.created_at)}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="my-6 rounded-xl border border-zinc-200/80 bg-[#FAFAFA] p-5">
                    <p className="whitespace-pre-wrap text-sm leading-relaxed text-zinc-800">
                      {selectedMessage.message}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={buildReplyMailtoHref(selectedMessage)}
                        onClick={() => void handleReplyClick(selectedMessage)}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#09090B] px-4 py-2 text-xs font-medium text-white hover:bg-[#1E3A8A]"
                      >
                        <Reply className="h-3.5 w-3.5" />
                        <span>Reply via Email</span>
                      </a>

                      {selectedMessage.status === 'Unread' ? (
                        <button
                          type="button"
                          disabled={updatingId === selectedMessage.id}
                          onClick={() => void handleStatusChange(selectedMessage, 'Read')}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 disabled:opacity-60 cursor-pointer"
                        >
                          <MailOpen className="h-3.5 w-3.5" />
                          <span>Mark as Read</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={updatingId === selectedMessage.id}
                          onClick={() => void handleStatusChange(selectedMessage, 'Unread')}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 disabled:opacity-60 cursor-pointer"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Mark as Unread</span>
                        </button>
                      )}

                      {selectedMessage.status !== 'Replied' && (
                        <button
                          type="button"
                          disabled={updatingId === selectedMessage.id}
                          onClick={() => void handleStatusChange(selectedMessage, 'Replied')}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-medium text-emerald-800 hover:bg-emerald-100 disabled:opacity-60 cursor-pointer"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Mark as Replied</span>
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setConfirmDeleteMessage(selectedMessage)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-rose-200 bg-white px-3.5 py-2 text-xs font-medium text-rose-700 hover:bg-rose-50 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="py-20 text-center text-sm text-zinc-500">
                  Select a message from the list to read its full contents.
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Delete Confirmation Dialog */}
      {confirmDeleteMessage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-xl">
            <h3 id="delete-dialog-title" className="font-display text-lg font-bold text-zinc-950">
              Delete Message?
            </h3>
            <p className="mt-2 text-sm text-zinc-600">
              Are you sure you want to permanently delete the message from{' '}
              <span className="font-medium text-zinc-900">{confirmDeleteMessage.full_name}</span>{' '}
              regarding <span className="font-medium text-zinc-900">{confirmDeleteMessage.subject}</span>?
              This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={Boolean(deletingId)}
                onClick={() => setConfirmDeleteMessage(null)}
                className="inline-flex min-h-[40px] items-center rounded-lg border border-zinc-300 bg-white px-4 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={Boolean(deletingId)}
                onClick={() => void handleDeleteConfirmed()}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-rose-600 px-4 py-2 text-xs font-medium text-white hover:bg-rose-700 disabled:opacity-60 cursor-pointer"
              >
                {deletingId ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Deleting...</span>
                  </>
                ) : (
                  <span>Delete Message</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
