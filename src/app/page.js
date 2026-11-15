'use client';

import Hero from '@/components/Hero';
import CategorySection from '@/components/CategorySection';
import ProductCard from '@/components/ProductCard';
import { DEMO_PRODUCTS } from '@/lib/utils';
import Link from 'next/link';
import { FiZap, FiShield, FiCheckCircle, FiUsers, FiClock, FiLock, FiStar, FiMail, FiCheck, FiPhone, FiHelpCircle, FiArrowRight, FiAlertOctagon } from 'react-icons/fi';
import { FaWhatsapp, FaFacebook, FaInstagram, FaTelegramPlane } from 'react-icons/fa';

export default function HomePage() {
  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen transition-colors">
      {/* HERO SECTION */}
      <Hero />

      {/* CORE INTEGRITY STATEMENT BANNER (Requested by user) */}
      <section className="bg-gradient-to-r from-cyan-50/90 via-white to-blue-50/90 dark:from-cyan-950/60 dark:via-slate-900 dark:to-blue-950/60 border-y border-cyan-200 dark:border-cyan-500/30 py-6 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <div className="space-y-1">
              <p className="text-sm sm:text-base font-black text-slate-900 dark:text-white tracking-wide">
                ✨ Premium SEO, AI and creative tools, shared or personal.
              </p>
              <p className="text-xs sm:text-sm text-emerald-700 dark:text-emerald-400 font-bold flex items-center justify-center md:justify-start gap-2">
                <FiCheckCircle className="text-emerald-600 dark:text-emerald-400 flex-shrink-0" size={17} />
                <span>We don’t sell cracked software, pirated license keys or stolen accounts.</span>
              </p>
            </div>
            <a
              href="#ask-first"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs shadow-md shadow-cyan-600/20 transition-all flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>Ask Before You Pay</span>
              <FiArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <CategorySection />

      {/* ========================================================================= */}
      {/* SECTION 1: PRIVATE TOOLS (1ST - Requested by user)                        */}
      {/* ========================================================================= */}
      <section id="private-tools-section" className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="p-6 rounded-3xl bg-gradient-to-r from-indigo-50/90 via-white to-purple-50/80 dark:from-indigo-950/40 dark:via-slate-900 dark:to-purple-950/30 border border-indigo-200 dark:border-indigo-800/60 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="space-y-1">
            <span className="text-xs font-mono font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300 border border-indigo-300 dark:border-indigo-800">
              100% PRIVATE • OWN EMAIL UPGRADE
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
              🛡️ Private Tools & Dedicated Personal Accounts
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
              Applied directly to your own personal Gmail, Discord, or email address. <strong>Zero password sharing</strong> — your prompt history, conversations, designs, and generated videos remain 100% private and confidential.
            </p>
          </div>
          <div className="flex-shrink-0">
            <Link
              href="/products"
              className="text-xs font-bold px-4 py-2 rounded-xl bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-700 shadow-sm hover:bg-slate-50 transition-colors inline-block"
            >
              Browse All Private Tools →
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DEMO_PRODUCTS.filter((p) => !p.tool_type || p.tool_type === 'private' || p.tool_type === 'both').map((product) => (
            <ProductCard key={`private-${product.id}`} product={product} variantType="Personal" />
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: SHARED TOOLS (2ND - Requested by user)                         */}
      {/* ========================================================================= */}
      <section id="shared-tools-section" className="py-14 bg-white dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 rounded-3xl bg-gradient-to-r from-cyan-50/90 via-white to-sky-50/80 dark:from-cyan-950/40 dark:via-slate-900 dark:to-sky-950/30 border border-cyan-200 dark:border-cyan-800/60 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div className="space-y-1">
              <span className="text-xs font-mono font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-cyan-100 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300 border border-cyan-300 dark:border-cyan-800">
                BUDGET-FRIENDLY • 1-DEVICE SEATS
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
                ⚡ Budget-Friendly Shared Tools
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
                High-quality verified shared seats with instant credentials unlock in your Client Area. Ideal for freelancers, students, and creators looking for premium AI access at unbeatable budget rates.
              </p>
            </div>
            <div className="flex-shrink-0">
              <Link
                href="/products"
                className="text-xs font-bold px-4 py-2 rounded-xl bg-white dark:bg-slate-800 text-cyan-700 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-700 shadow-sm hover:bg-slate-50 transition-colors inline-block"
              >
                Browse All Shared Tools →
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEMO_PRODUCTS.filter((p) => !p.tool_type || p.tool_type === 'shared' || p.tool_type === 'both').map((product) => (
              <ProductCard key={`shared-${product.id}`} product={product} variantType="Shared" />
            ))}
          </div>
        </div>
      </section>

      {/* HOW ACCESS WORKS SECTION (Requested by user) */}
      <section id="how-access-works" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-cyan-700 dark:text-cyan-400 font-mono text-xs uppercase tracking-wider font-bold px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-950/80 border border-cyan-200 dark:border-cyan-800/40">
            Simple & Transparent Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mt-3">
            How Access Works
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2">
            Getting your digital software access is fast, transparent, and hassle-free.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Step 1 */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 hover:shadow-lg transition-all flex flex-col justify-between shadow-sm">
            <div>
              <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950 border border-indigo-200 dark:border-indigo-500/40 text-indigo-700 dark:text-indigo-400 font-mono font-black flex items-center justify-center text-sm mb-4">
                01
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Choose Private or Shared</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Pick <strong>Private Tools</strong> (applied to your personal email) or <strong>Shared Tools</strong> (instant budget login credentials).
              </p>
            </div>
            <span className="text-[11px] text-indigo-700 dark:text-indigo-400 font-bold mt-4 block">1-Click Selection</span>
          </div>

          {/* Step 2 */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-400 hover:shadow-lg transition-all flex flex-col justify-between shadow-sm">
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-500/40 text-blue-700 dark:text-blue-400 font-mono font-black flex items-center justify-center text-sm mb-4">
                02
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Pay & Submit TrxID</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Transfer via <strong>bKash</strong>, <strong>Nagad</strong>, <strong>Rocket</strong>, or <strong>Binance Pay (USDT)</strong> and submit your Transaction ID on checkout.
              </p>
            </div>
            <span className="text-[11px] text-blue-700 dark:text-blue-400 font-bold mt-4 block">Secure Local & Crypto</span>
          </div>

          {/* Step 3 */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-purple-400 hover:shadow-lg transition-all flex flex-col justify-between shadow-sm">
            <div>
              <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950 border border-purple-200 dark:border-purple-500/40 text-purple-700 dark:text-purple-400 font-mono font-black flex items-center justify-center text-sm mb-4">
                03
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Instant Verification</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Our operations team verifies your TrxID within <strong>1 to 30 minutes</strong> and assigns your dedicated credentials or team invite.
              </p>
            </div>
            <span className="text-[11px] text-purple-700 dark:text-purple-400 font-bold mt-4 block">1–30 Min Turnaround</span>
          </div>

          {/* Step 4 */}
          <div className="p-6 rounded-2xl bg-emerald-50/80 dark:bg-slate-900 border border-emerald-300 dark:border-emerald-500/40 hover:shadow-lg transition-all flex flex-col justify-between shadow-sm">
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-400 font-mono font-black flex items-center justify-center text-sm mb-4">
                04
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">Credentials Unlocked</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Log into your <strong>Client Area</strong> to view your login ID, password, activation link, and usage guidelines with 1-click copy.
              </p>
            </div>
            <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-bold mt-4 block">Direct Portal Reveal</span>
          </div>
        </div>
      </section>

      {/* TRUST & VERIFICATION SECTION (Requested by user) */}
      <section id="trust-verification" className="py-20 bg-white dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-cyan-700 dark:text-cyan-400 font-mono text-xs uppercase tracking-wider font-bold px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-950/80 border border-cyan-200 dark:border-cyan-800/40">
              Zero Piracy • 100% Genuine
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mt-3">
              [Trust & Verification] Standard
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
              We operate under strict ethical standards. We never sell cracked software, modified APKs, pirated keys, or hijacked accounts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-cyan-50 dark:bg-cyan-950 border border-cyan-200 dark:border-cyan-500/40 flex items-center justify-center text-cyan-700 dark:text-cyan-400 text-2xl">
                🛡️
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Genuine Enterprise & Team Billing</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                All subscriptions are billed legitimately using valid corporate credit cards, enterprise developer programs, or official educational team seats.
              </p>
              <ul className="text-xs text-slate-700 dark:text-slate-300 space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800 font-medium">
                <li className="flex items-center gap-2">✓ Zero risk of malware or trojans</li>
                <li className="flex items-center gap-2">✓ 100% clean official service links</li>
              </ul>
            </div>

            <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-500/40 flex items-center justify-center text-emerald-700 dark:text-emerald-400 text-2xl">
                ✨
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Direct Email Upgrades</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                For Personal accounts, we invite your own Gmail or email address directly. Your conversations, images, designs, and API credits remain completely confidential.
              </p>
              <ul className="text-xs text-slate-700 dark:text-slate-300 space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800 font-medium">
                <li className="flex items-center gap-2">✓ No shared logins or passwords</li>
                <li className="flex items-center gap-2">✓ Your private data stays private</li>
              </ul>
            </div>

            <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-4 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-950 border border-purple-200 dark:border-purple-500/40 flex items-center justify-center text-purple-700 dark:text-purple-400 text-2xl">
                🤝
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Guaranteed Replacement Policy</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Every subscription is covered by an active replacement warranty (7 to 30 days). If any session expires or undergoes provider maintenance, we fix or replace it immediately.
              </p>
              <ul className="text-xs text-slate-700 dark:text-slate-300 space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800 font-medium">
                <li className="flex items-center gap-2">✓ 1-Click support on WhatsApp</li>
                <li className="flex items-center gap-2">✓ Live warranty tracking in Client Area</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ASK FIRST / ASK BEFORE YOU PAY SECTION (Requested by user) */}
      <section id="ask-first" className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="rounded-3xl bg-gradient-to-br from-amber-50/90 via-orange-50/40 to-white dark:from-amber-950/40 dark:via-slate-900 dark:to-slate-950 border border-amber-300 dark:border-amber-500/40 p-8 sm:p-12 shadow-md relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-xl text-left">
              <span className="text-xs font-mono font-bold text-amber-800 dark:text-amber-400 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/80 border border-amber-300 dark:border-amber-800/40 uppercase">
                Pre-Purchase Consultation
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">
                Ask First. Ask Before You Pay.
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Have questions before ordering? Unsure about device limits, browser extension support, personal email compatibility, or renewal policies?
              </p>
              <p className="text-xs sm:text-sm text-amber-800 dark:text-amber-200 font-semibold">
                Our support team is online 24/7. Message us directly on WhatsApp or Telegram to get immediate clarity before spending a single penny!
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="https://wa.me/8801800000000?text=Hello%20ToolsHub%20Pro%2C%20I%20have%20questions%20before%20ordering"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
                >
                  <FaWhatsapp size={18} />
                  <span>Ask on WhatsApp</span>
                </a>

                <a
                  href="https://t.me/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
                >
                  <FaTelegramPlane size={18} />
                  <span>Ask on Telegram</span>
                </a>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-950 border border-amber-200 dark:border-slate-800 text-xs space-y-3 w-full md:w-72 flex-shrink-0 shadow-sm">
              <h4 className="font-bold text-slate-900 dark:text-white text-sm">Common Pre-Order Queries:</h4>
              <p className="text-slate-600 dark:text-slate-400">❓ "Can I use ChatGPT Plus on my phone?"</p>
              <p className="text-slate-600 dark:text-slate-400">❓ "How does Canva Pro upgrade to my Gmail?"</p>
              <p className="text-slate-600 dark:text-slate-400">❓ "Can I pay using Binance USDT?"</p>
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-emerald-700 dark:text-emerald-400 font-bold">
                ✓ Response time: Under 5 mins
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT US SECTION (Requested by user: FB, WhatsApp, IG, TG, Email, Phone) */}
      <section id="contact-us" className="py-20 bg-slate-100/60 dark:bg-slate-900/60 border-t border-slate-200 dark:border-slate-800 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-cyan-700 dark:text-cyan-400 font-mono text-xs uppercase tracking-wider font-bold">
              Always Here For You
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mt-2">
              Contact ToolsHub Pro
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2">
              Reach out across any channel of your choice for pre-order questions, billing support, or instant assistance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* WhatsApp */}
            <a
              href="https://wa.me/8801800000000?text=Hello%20ToolsHub%20Pro"
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 hover:shadow-md transition-all group shadow-sm"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                <FaWhatsapp />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">WhatsApp Helpline</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-mono">+880 1800-000000</p>
              <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold mt-3 block group-hover:underline">Instant Live Chat →</span>
            </a>

            {/* Telegram */}
            <a
              href="https://t.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-sky-500 hover:shadow-md transition-all group shadow-sm"
            >
              <div className="w-12 h-12 rounded-xl bg-sky-50 dark:bg-sky-950 border border-sky-200 dark:border-sky-800/40 text-sky-600 dark:text-sky-400 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                <FaTelegramPlane />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">Telegram Channel & Support</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-mono">@ToolsHubProSupport</p>
              <span className="text-[11px] text-sky-600 dark:text-sky-400 font-bold mt-3 block group-hover:underline">Message on Telegram →</span>
            </a>

            {/* Facebook */}
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-blue-500 hover:shadow-md transition-all group shadow-sm"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800/40 text-blue-600 dark:text-blue-400 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                <FaFacebook />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">Facebook Official Page</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-mono">facebook.com/ToolsHubPro</p>
              <span className="text-[11px] text-blue-600 dark:text-blue-400 font-bold mt-3 block group-hover:underline">Open Messenger →</span>
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-pink-500 hover:shadow-md transition-all group shadow-sm"
            >
              <div className="w-12 h-12 rounded-xl bg-pink-50 dark:bg-pink-950 border border-pink-200 dark:border-pink-800/40 text-pink-600 dark:text-pink-400 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                <FaInstagram />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">Instagram Official</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-mono">@ToolsHubPro</p>
              <span className="text-[11px] text-pink-600 dark:text-pink-400 font-bold mt-3 block group-hover:underline">Follow & DM →</span>
            </a>

            {/* Direct Phone */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-cyan-50 dark:bg-cyan-950 border border-cyan-200 dark:border-cyan-800/40 text-cyan-700 dark:text-cyan-400 flex items-center justify-center text-xl mb-4">
                <FiPhone />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">Phone Hotline</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-mono">+880 1800-000000</p>
              <span className="text-[10px] text-slate-500 mt-3 block">10:00 AM – 11:00 PM Daily</span>
            </div>

            {/* Email Support */}
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950 border border-indigo-200 dark:border-indigo-800/40 text-indigo-700 dark:text-indigo-400 flex items-center justify-center text-xl mb-4">
                <FiMail />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">Official Support Email</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-mono">support@toolshub.vercel.app</p>
              <span className="text-[11px] text-slate-500 mt-3 block">Replies within 1 hour</span>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 p-8 sm:p-12 text-center shadow-xl text-white">
          <h2 className="text-2xl sm:text-4xl font-black leading-tight">
            Ready to Get Your Genuine Tools Access?
          </h2>
          <p className="text-xs sm:text-sm text-cyan-100 mt-3 max-w-xl mx-auto leading-relaxed">
            Remember: We never sell cracked software or pirated keys. Genuine tools, shared or personal, delivered in 1 to 30 minutes.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <Link
              href="/products"
              className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-slate-950 font-black text-xs sm:text-sm shadow-lg transition-all"
            >
              Browse 16+ Verified Tools
            </Link>
            <Link
              href="/orders"
              className="px-6 py-3.5 rounded-xl bg-slate-900/60 hover:bg-slate-900 text-white font-bold text-xs sm:text-sm border border-white/20 transition-all"
            >
              Access Client Area
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
