'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { formatPrice, formatDate, getStatusColor, getStatusEnglish } from '@/lib/utils';
import { FiCheckCircle, FiClock, FiKey, FiCopy, FiExternalLink, FiDownload, FiShield, FiAlertTriangle, FiUser, FiLogOut, FiMessageSquare, FiSun, FiMoon, FiX, FiCheck, FiPackage, FiShoppingBag, FiCalendar } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function OrdersClientPortalPage() {
  const { user, signOut } = useAuth();
  const [localUser, setLocalUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [copiedKey, setCopiedKey] = useState(null);
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    // Check localStorage user session fallback
    const savedUser = JSON.parse(localStorage.getItem('toolshub_current_user') || 'null');
    if (savedUser) {
      setLocalUser(savedUser);
    }

    const localOrders = JSON.parse(localStorage.getItem('toolshub_orders') || '[]');
    setOrders(localOrders);

    const savedTheme = localStorage.getItem('toolshub_theme') || 'light';
    setTheme(savedTheme);
  }, []);

  const activeUser = user ? {
    name: user.user_metadata?.full_name || user.email?.split('@')[0],
    email: user.email
  } : localUser;

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('toolshub_theme', next);
    if (next === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    toast.success(`Theme switched to ${next} mode!`);
  };

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(label);
    toast.success(`${label} copied to clipboard!`);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleLogout = () => {
    if (signOut) signOut();
    localStorage.removeItem('toolshub_current_user');
    setLocalUser(null);
    toast.success('Signed out successfully.');
  };

  const handleQuickDemoLogin = (email, name) => {
    const demo = { name, email, phone: '01712984567' };
    localStorage.setItem('toolshub_current_user', JSON.stringify(demo));
    setLocalUser(demo);
    toast.success(`Logged in as ${name}!`);
  };

  const todayFormatted = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

    // If not logged in, render the direct Login to your Account form
  if (!activeUser) {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-cyan-400/50 shadow-xl space-y-4">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3 text-center">
            <h1 className="text-xl font-black text-slate-900 dark:text-white">Login to your Account</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Access your purchased tools and digital credentials</p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const email = e.target.email.value.trim();
              const pass = e.target.password.value;
              if (!email || !pass) {
                toast.error('Please enter your email and password.');
                return;
              }
              const users = JSON.parse(localStorage.getItem('toolshub_users') || '[]');
              const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
              if (found && found.password === pass) {
                const session = { name: found.name, email: found.email, phone: found.phone };
                localStorage.setItem('toolshub_current_user', JSON.stringify(session));
                setLocalUser(session);
                toast.success(`Welcome back, ${found.name}!`);
              } else if (found) {
                toast.error('Invalid password.');
              } else {
                // If not found, create guest session or check fallback
                const session = { name: email.split('@')[0], email, phone: '' };
                localStorage.setItem('toolshub_current_user', JSON.stringify(session));
                setLocalUser(session);
                toast.success('Logged in!');
              }
            }}
            className="space-y-3.5 text-xs"
          >
            <div>
              <label className="block text-slate-800 dark:text-slate-200 font-bold mb-1">Email</label>
              <input
                name="email"
                type="email"
                required
                placeholder="Enter your email"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 font-medium"
              />
            </div>

            <div>
              <label className="block text-slate-800 dark:text-slate-200 font-bold mb-1">Password</label>
              <input
                name="password"
                type="password"
                required
                placeholder="Enter your password"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 font-mono"
              />
            </div>

            <div className="flex justify-end pt-0.5">
              <button
                type="button"
                onClick={() => toast('To reset password, contact WhatsApp: +880 1800-000000 or email support@toolshub.vercel.app', { icon: 'info' })}
                className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-black text-xs shadow-md shadow-cyan-600/20 transition-all"
            >
              Sign In
            </button>

            <div className="text-center pt-2">
              <Link href="/auth/signup" className="text-xs text-cyan-600 dark:text-cyan-400 font-bold hover:underline">
                Not registered yet? Signup here
              </Link>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2"> 1-Click Demo Accounts</p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickDemoLogin('tanvir.dev@gmail.com', 'Tanvir Ahmed')}
                  className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 border border-cyan-200 dark:border-cyan-900/50 text-left transition-colors"
                >
                  <span className="block text-[11px] font-bold text-slate-900 dark:text-white">Tanvir Ahmed</span>
                  <span className="block text-[9px] text-slate-500 font-mono">tanvir.dev@gmail.com</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickDemoLogin('alex@creativestudio.io', 'Alex Morgan')}
                  className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-left transition-colors"
                >
                  <span className="block text-[11px] font-bold text-slate-900 dark:text-white">Alex Morgan</span>
                  <span className="block text-[9px] text-slate-500 font-mono">alex@creativestudio.io</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // Filter orders strictly for this user
  const myOrders = orders.filter(
    (o) => o.customer_email?.toLowerCase() === activeUser.email?.toLowerCase()
  );
  const approvedOrders = myOrders.filter((o) => o.status === 'Approved');
  const pendingOrders = myOrders.filter((o) => o.status === 'Pending');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* User Header Profile & Greeting */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-950/80 border border-cyan-200 dark:border-cyan-800/60 text-[11px] font-mono font-bold text-cyan-800 dark:text-cyan-300 mb-2">
            <FiCalendar size={13} />
            <span>Today: {todayFormatted}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Hello, {activeUser.name}
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-mono">
            Registered Email: <strong className="text-slate-900 dark:text-white">{activeUser.email}</strong> &bull; Access credentials ready below
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Help & Support Button */}
          <button
            onClick={() => setShowSupportModal(true)}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all flex items-center gap-1.5"
          >
            <FiMessageSquare size={13} />
            <span>Help & Support</span>
          </button>

          {/* Theme switcher */}
          <button
            onClick={toggleTheme}
            className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs transition-colors flex items-center gap-1"
          >
            {theme === 'dark' ? <FiSun size={14} className="text-amber-400" /> : <FiMoon size={14} />}
            <span className="hidden sm:inline">Theme</span>
          </button>

          <Link
            href="/products"
            className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow-md shadow-cyan-600/20 transition-all"
          >
            + Buy Tools
          </Link>
        </div>
      </div>

      {/* Support Modal */}
      {showSupportModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-cyan-400/50 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-emerald-600 dark:text-emerald-400 text-xl font-bold">
                  
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white">Help & Support</h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Fast 515 Minute Assistance</p>
                </div>
              </div>
              <button onClick={() => setShowSupportModal(false)} className="text-slate-400 hover:text-slate-700 dark:hover:text-white">
                <FiX size={18} />
              </button>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Have questions regarding tool credentials or replacement warranties? Reach us via any channel:
            </p>

            <div className="space-y-2.5 text-xs">
              <a
                href="https://wa.me/8801800000000"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between hover:bg-emerald-100 transition-colors"
              >
                <div>
                  <p className="font-bold text-slate-900 dark:text-white"> WhatsApp Instant Support</p>
                  <p className="text-[10px] text-emerald-700 dark:text-emerald-400 font-mono">+880 1800-000000</p>
                </div>
                <span className="text-emerald-600 font-bold">&rarr;</span>
              </a>

              <a
                href="https://t.me/toolshubpro"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-2xl bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200 dark:border-cyan-800 flex items-center justify-between hover:bg-cyan-100 transition-colors"
              >
                <div>
                  <p className="font-bold text-slate-900 dark:text-white"> Telegram Channel & DM</p>
                  <p className="text-[10px] text-cyan-700 dark:text-cyan-400 font-mono">@ToolsHubSupport</p>
                </div>
                <span className="text-cyan-600 font-bold">&rarr;</span>
              </a>

              <div className="p-3.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-900 dark:text-white"> Official Support Email</p>
                  <p className="text-[10px] text-indigo-700 dark:text-indigo-400 font-mono">support@toolshub.vercel.app</p>
                </div>
                <button
                  onClick={() => handleCopy('support@toolshub.vercel.app', 'Email')}
                  className="px-2.5 py-1 rounded-xl bg-white dark:bg-slate-900 border border-indigo-200 text-[10px] font-bold text-indigo-700"
                >
                  Copy
                </button>
              </div>
            </div>

            <button
              onClick={() => setShowSupportModal(false)}
              className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase block">Total Tools</span>
            <span className="text-2xl font-black text-slate-900 dark:text-white font-mono mt-0.5 block">{myOrders.reduce((sum, o) => sum + (o.items?.length || 0), 0)}</span>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-cyan-50 dark:bg-cyan-950/60 border border-cyan-200 dark:border-cyan-800 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
            <FiPackage size={22} />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-900/60 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400 uppercase block">Active Unlocked Tools</span>
            <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono mt-0.5 block">{approvedOrders.length}</span>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <FiKey size={22} />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-900/60 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono font-bold text-amber-600 dark:text-amber-400 uppercase block">Pending Verification</span>
            <span className="text-2xl font-black text-amber-600 dark:text-amber-400 font-mono mt-0.5 block">{pendingOrders.length}</span>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 flex items-center justify-center text-amber-600 dark:text-amber-400">
            <FiClock size={22} />
          </div>
        </div>
      </div>

      {/* Purchased Tools List with Interactive Click to Reveal */}
      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
            <FiKey className="text-cyan-600" />
            <span>Your Purchased Tools</span>
            <span className="text-xs font-mono font-normal text-slate-500">
              ({myOrders.length} tools)
            </span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Click any tool card below to reveal your Private Email invitation or Shared ID/Password.
          </p>
        </div>

        {myOrders.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-800 shadow-sm space-y-3">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-cyan-50 dark:bg-cyan-950/60 border border-cyan-200 dark:border-cyan-800 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
              <FiShoppingBag size={28} />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              No tools purchased yet under {activeUser.email}
            </h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Explore our store and get your private or shared tool seats delivered in 1 - 30 minutes.
            </p>
            <Link
              href="/products"
              className="inline-block mt-3 px-5 py-2.5 rounded-xl bg-cyan-600 text-white font-bold text-xs shadow-md"
            >
              Explore Tools Catalog
            </Link>
          </div>
        ) : (
          <div className="space-y-3.5">
            {myOrders.map((order) => {
              const isApproved = order.status === 'Approved' && order.credentials;
              const isExpanded = expandedOrder === order.id || (myOrders.length === 1 && isApproved);
              const isPersonal = order.items?.some((i) => i.variant === 'Personal');

              return (
                <div
                  key={order.id}
                  className={`rounded-3xl bg-white dark:bg-slate-900 border ${
                    isApproved ? 'border-cyan-300 dark:border-cyan-800/80 shadow-sm' : 'border-amber-200 dark:border-amber-900/60'
                  } overflow-hidden transition-all`}
                >
                  {/* Clickable Header */}
                  <div
                    onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                    className="p-5 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`w-12 h-12 rounded-2xl ${
                        isPersonal ? 'bg-gradient-to-tr from-indigo-500 to-purple-600' : 'bg-gradient-to-tr from-cyan-500 to-blue-600'
                      } p-0.5 shadow-md flex-shrink-0 flex items-center justify-center text-white text-xl`}>
                        {isPersonal ? '' : ''}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-bold text-slate-900 dark:text-white text-sm">
                            {order.items?.map((i) => i.name).join(', ')}
                          </h3>
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                            isPersonal ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 border border-indigo-200' : 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300 border border-cyan-200'
                          }`}>
                            {isPersonal ? 'Private (Personal Email)' : 'Shared Seat'}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 font-mono">
                          Order: {order.id}  Purchased on: {new Date(order.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3">
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                        isApproved ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-amber-100 text-amber-800 border border-amber-300 animate-pulse'
                      }`}>
                        {isApproved ? ' Access Ready (Click to View)' : ' Awaiting Admin Approval'}
                      </span>
                      <span className={`text-xs text-slate-400 font-bold transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}>
                        
                      </span>
                    </div>
                  </div>

                  {/* Expanded Credentials */}
                  {isExpanded && (
                    <div className="p-5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/50 space-y-4">
                      {isApproved ? (
                        <div className="p-4 rounded-2xl bg-cyan-50/70 dark:bg-cyan-950/30 border border-cyan-200 dark:border-cyan-800/80 space-y-3 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="font-bold uppercase text-cyan-800 dark:text-cyan-300">
                              {isPersonal ? ' Private Personal Upgrade' : ' Shared Login Credentials'}
                            </span>
                            <span className="text-[10px] font-bold text-emerald-600"> 30-Day Warranty Active</span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                              <div className="min-w-0 pr-2">
                                <span className="text-[9px] text-slate-400 uppercase font-bold block">{isPersonal ? 'Invited Email' : 'Login ID'}</span>
                                <span className="font-mono font-bold text-slate-900 dark:text-white text-xs select-all truncate block">{order.credentials.login_id}</span>
                              </div>
                              <button onClick={() => handleCopy(order.credentials.login_id, 'Login ID')} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-[10px] font-bold">Copy</button>
                            </div>

                            <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                              <div className="min-w-0 pr-2">
                                <span className="text-[9px] text-slate-400 uppercase font-bold block">{isPersonal ? 'Activation Token' : 'Password'}</span>
                                <span className="font-mono font-bold text-slate-900 dark:text-white text-xs select-all truncate block">{order.credentials.password}</span>
                              </div>
                              <button onClick={() => handleCopy(order.credentials.password, 'Password')} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-[10px] font-bold">Copy</button>
                            </div>
                          </div>

                          {order.credentials.instructions && (
                            <p className="text-[11px] text-slate-700 dark:text-slate-300">
                              <strong>Instructions:</strong> {order.credentials.instructions}
                            </p>
                          )}

                          {order.credentials.access_url && (
                            <a
                              href={order.credentials.access_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-bold text-cyan-700 dark:text-cyan-400 hover:underline"
                            >
                              <span>Open Official Service Login Portal &rarr;</span>
                            </a>
                          )}
                        </div>
                      ) : (
                        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300 text-xs text-amber-900 dark:text-amber-200">
                          <p className="font-bold"> Credentials Locked: Admin Verification in Progress</p>
                          <p className="text-[11px] mt-0.5">
                            Our Admin is verifying your payment (TrxID: {order.transaction_id}). Once approved, your ID and Password will unlock right here. Turnaround: 130 minutes.
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Previous Purchase History */}
      <div className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
        <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
          <FiShield className="text-indigo-600" />
          <span>Previous Purchase & Order History</span>
          <span className="text-xs font-mono font-normal text-slate-500">
            ({myOrders.length} records)
          </span>
        </h2>

        <div className="space-y-2.5">
          {myOrders.map((order) => (
            <div
              key={order.id}
              className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shadow-sm"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-slate-900 dark:text-white">{order.id}</span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                      order.status === 'Approved'
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : 'bg-amber-100 text-amber-800 border border-amber-300 animate-pulse'
                    }`}
                  >
                    {order.status === 'Approved' ? 'Approved' : 'Pending Verification'}
                  </span>
                </div>
                <p className="text-slate-500 mt-1">
                  Items: <strong>{order.items?.map((i) => `${i.name} (${i.variant})`).join(', ')}</strong>
                </p>
                <p className="text-[10px] text-slate-400 mt-0.5 font-mono">
                  Date: {new Date(order.created_at).toLocaleString()}  TrxID: {order.transaction_id}
                </p>
              </div>

              <div className="text-right">
                <span className="font-mono font-bold text-sm text-slate-900 dark:text-white">
                  {order.total_bdt}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
