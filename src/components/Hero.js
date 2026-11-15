'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FiZap, FiShield, FiClock, FiSearch, FiCheckCircle } from 'react-icons/fi';

export default function Hero() {
  const [search, setSearch] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(search)}`;
    }
  };

  return (
    <section className="relative overflow-hidden bg-white dark:bg-slate-950 text-slate-900 dark:text-white pt-16 pb-20 border-b border-slate-200 dark:border-slate-800/80">
      {/* Background radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-cyan-500/10 via-blue-500/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          {/* Top Announcement Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-50 dark:bg-slate-900 border border-cyan-200 dark:border-cyan-500/30 text-xs text-cyan-800 dark:text-cyan-300 mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping" />
            <span className="font-semibold">Lightning 1–30 Minute Instant Delivery ⚡</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.15]">
            World-Class <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">AI & Digital Tools</span> at Affordable Rates
          </h1>

          <p className="mt-5 text-sm sm:text-base text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
            The premier platform for freelancers, agencies, software engineers, and digital creators. Instant credentials reveal, dual currency (BDT ৳ & USD $), and bKash / Nagad / Binance Pay integration.
          </p>

          {/* Hero Quick Search Bar */}
          <form onSubmit={handleSearch} className="mt-8 max-w-xl mx-auto">
            <div className="relative flex items-center">
              <input
                type="text"
                placeholder="Search tools (e.g. ChatGPT, Midjourney, Claude, Canva, Semrush)..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-5 py-3.5 pl-11 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:bg-white shadow-sm transition-all"
              />
              <FiSearch className="absolute left-4 text-slate-400" size={18} />
              <button
                type="submit"
                className="absolute right-2 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs transition-colors shadow-sm"
              >
                Search
              </button>
            </div>
          </form>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/products"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-cyan-600/20 transition-all hover:scale-105"
            >
              🚀 Explore All Tools
            </Link>

            <Link
              href="/#personal-accounts"
              className="px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-semibold text-xs sm:text-sm transition-all shadow-sm"
            >
              🛡️ Personal Accounts Spotlight
            </Link>

            <Link
              href="/orders"
              className="px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-cyan-700 dark:text-cyan-400 border border-slate-200 dark:border-cyan-800/60 font-semibold text-xs sm:text-sm transition-all shadow-sm"
            >
              🔑 Client Area
            </Link>
          </div>

          {/* Core Guarantees Grid */}
          <div className="mt-14 pt-10 border-t border-slate-200 dark:border-slate-900 grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-xl bg-cyan-50 dark:bg-cyan-950/60 border border-cyan-200 dark:border-cyan-500/30 flex items-center justify-center text-cyan-700 dark:text-cyan-400 mb-2">
                <FiClock size={20} />
              </div>
              <h4 className="text-slate-900 dark:text-white text-xs font-bold">1–30 Min Delivery</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Instant upon verification</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-500/30 flex items-center justify-center text-blue-700 dark:text-blue-400 mb-2">
                <FiShield size={20} />
              </div>
              <h4 className="text-slate-900 dark:text-white text-xs font-bold">Full Replacement</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">7 to 30 days warranty</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-center text-emerald-700 dark:text-emerald-400 mb-2">
                <FiZap size={20} />
              </div>
              <h4 className="text-slate-900 dark:text-white text-xs font-bold">Multi-Payment</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">bKash, Nagad, Binance</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-500/30 flex items-center justify-center text-purple-700 dark:text-purple-400 mb-2">
                <FiCheckCircle size={20} />
              </div>
              <h4 className="text-slate-900 dark:text-white text-xs font-bold">Instant Credentials</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Direct in Client Area</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
