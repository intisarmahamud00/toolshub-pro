import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200 dark:border-slate-800 bg-[#FAF8F5] dark:bg-slate-950 text-slate-600 dark:text-slate-400 pt-16 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* TOP GRID: BRAND INFO & 4 COLUMNS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">

          {/* BRAND & CONTACT INFO (LEFT 5 COLUMNS) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 p-0.5 shadow-md flex items-center justify-center">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                  <svg className="w-5 h-5 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="currentColor" fillOpacity="0.2" />
                  </svg>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xl font-black tracking-tight text-slate-950 dark:text-white">Tools<span className="text-cyan-600 dark:text-cyan-400">Hub</span></span>
                  <span className="text-[9px] font-mono font-extrabold px-1.5 py-0.5 rounded bg-gradient-to-r from-cyan-500 to-blue-600 text-white tracking-wider shadow-sm ml-1.5">PRO</span>
                </div>
                <div className="text-[9px] font-mono tracking-widest text-slate-500 dark:text-slate-400 uppercase font-bold">GROUP BUY SEO &amp; AI TOOLS</div>
              </div>
            </div>

            <p className="text-sm font-semibold text-slate-900 dark:text-white leading-snug pt-1">
              Premium SEO, AI and creative tools, <span className="italic font-serif text-rose-700 dark:text-rose-400">shared or personal.</span>
            </p>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              We don't sell cracked software, pirated license keys or stolen accounts.
            </p>

            <div className="space-y-1 text-xs font-mono pt-1 text-slate-800 dark:text-slate-200 font-medium">
              <div>
                <a href="mailto:admin@toolshub.pro" className="hover:text-cyan-600 dark:hover:text-cyan-400 underline underline-offset-2">admin@toolshub.pro</a>
              </div>
              <div>
                <a href="tel:+8809639001122" className="hover:text-cyan-600 dark:hover:text-cyan-400 underline underline-offset-2">+880 9639001122</a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400 pt-1">
              <a href="#" className="hover:text-slate-900 dark:hover:text-white underline underline-offset-2">Facebook</a>
              <span>&middot;</span>
              <a href="#" className="hover:text-slate-900 dark:hover:text-white underline underline-offset-2">Instagram</a>
              <span>&middot;</span>
              <a href="#" className="hover:text-slate-900 dark:hover:text-white underline underline-offset-2">LinkedIn</a>
              <span>&middot;</span>
              <a href="#" className="hover:text-slate-900 dark:hover:text-white underline underline-offset-2">X</a>
              <span>&middot;</span>
              <a href="#" className="hover:text-slate-900 dark:hover:text-white underline underline-offset-2">Telegram</a>
              <span>&middot;</span>
              <a href="#" className="hover:text-slate-900 dark:hover:text-white underline underline-offset-2">WhatsApp channel</a>
            </div>
          </div>

          {/* 4 NAVIGATION COLUMNS (RIGHT 7 COLUMNS) */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-8 text-xs">

            {/* TOOLS */}
            <div className="space-y-3">
              <h4 className="font-mono text-[11px] font-bold text-slate-400 uppercase tracking-wider">TOOLS</h4>
              <ul className="space-y-2.5">
                <li><Link href="/products" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium">All tools</Link></li>
                <li><Link href="/products" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium">Packs</Link></li>
                <li><Link href="/products" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium">Personal accounts</Link></li>
                <li><Link href="/#how-access-works" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium">Tool limits</Link></li>
                <li><Link href="/orders" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium">Request a tool</Link></li>
              </ul>
            </div>

            {/* COMPANY */}
            <div className="space-y-3">
              <h4 className="font-mono text-[11px] font-bold text-slate-400 uppercase tracking-wider">COMPANY</h4>
              <ul className="space-y-2.5">
                <li><Link href="/#trust-verification" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium">Trust &amp; verification</Link></li>
                <li><Link href="/#how-access-works" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium">How it works</Link></li>
                <li><Link href="/#how-access-works" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium">Editorial policy</Link></li>
                <li><Link href="/#trust-verification" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium">How we check</Link></li>
                <li><Link href="/orders" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium">Affiliate program</Link></li>
                <li><Link href="/#contact-us" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium">Contact</Link></li>
              </ul>
            </div>

            {/* HELP */}
            <div className="space-y-3">
              <h4 className="font-mono text-[11px] font-bold text-slate-400 uppercase tracking-wider">HELP</h4>
              <ul className="space-y-2.5">
                <li><Link href="/orders" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium">Help center</Link></li>
                <li><Link href="/#ask-first" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium">Blog</Link></li>
                <li><Link href="/#trust-verification" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium">Refund &amp; warranty policy</Link></li>
                <li><Link href="/#how-access-works" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium">Fair use policy</Link></li>
                <li><Link href="/orders" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium">Live chat</Link></li>
              </ul>
            </div>

            {/* LEGAL */}
            <div className="space-y-3">
              <h4 className="font-mono text-[11px] font-bold text-slate-400 uppercase tracking-wider">LEGAL</h4>
              <ul className="space-y-2.5">
                <li><Link href="/#trust-verification" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium">Terms of service</Link></li>
                <li><Link href="/#trust-verification" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium">Privacy policy</Link></li>
                <li><Link href="/#trust-verification" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium">Refund policy</Link></li>
                <li><Link href="/company" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 font-medium">Cookie settings</Link></li>
              </ul>
            </div>

          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-slate-200/90 dark:border-slate-800"></div>

        {/* WE ACCEPT (STRIPE & PAYPAL EXCLUDED AS REQUESTED) */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3.5">
          <span className="text-[11px] font-mono font-bold tracking-wider text-slate-400 uppercase whitespace-nowrap">WE ACCEPT</span>
          
          <div className="flex flex-wrap items-center gap-2">
            <div className="h-8 px-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center shadow-xs">
              <span className="font-black italic text-[#1434CB] tracking-tighter text-sm">VISA</span>
            </div>

            <div className="h-8 px-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center shadow-xs">
              <div className="flex items-center gap-1.5">
                <div className="flex -space-x-1.5">
                  <div className="w-3.5 h-3.5 rounded-full bg-[#EB001B]"></div>
                  <div className="w-3.5 h-3.5 rounded-full bg-[#F79E1B] opacity-90"></div>
                </div>
                <span className="font-bold text-[10px] text-slate-800 dark:text-slate-200 lowercase">mastercard</span>
              </div>
            </div>

            <div className="h-8 px-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center shadow-xs">
              <span className="font-black text-[10px] text-[#006FCF] bg-[#006FCF]/10 px-1 py-0.5 rounded">AMEX</span>
            </div>

            <div className="h-8 px-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center shadow-xs">
              <div className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E2136E]"></span>
                <span className="font-black text-[11px] text-[#E2136E]">bKash</span>
              </div>
            </div>

            <div className="h-8 px-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center shadow-xs">
              <div className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F7931E]"></span>
                <span className="font-black text-[11px] text-[#F7931E]">নগদ</span>
              </div>
            </div>

            <div className="h-8 px-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center shadow-xs">
              <div className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#8C3494]"></span>
                <span className="font-black text-[11px] text-[#8C3494]">রকেট</span>
              </div>
            </div>

            <div className="h-8 px-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center shadow-xs">
              <div className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#003B73]"></span>
                <span className="font-black text-[11px] text-[#003B73] dark:text-sky-400">upay</span>
              </div>
            </div>

            <div className="h-8 px-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center shadow-xs">
              <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                <svg className="w-3.5 h-3.5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 21h18M3 10h18M5 10v11m4-11v11m6-11v11m4-11v11M4 10h16L12 3 4 10z"/></svg>
                <span className="font-black text-[9px] tracking-wider uppercase">BANK TRANSFER</span>
              </div>
            </div>

            <div className="h-8 px-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center shadow-xs">
              <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                <svg className="w-3.5 h-3.5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                <span className="font-black text-[9px] tracking-wider uppercase">CRYPTO</span>
              </div>
            </div>
          </div>
        </div>

        {/* COPYRIGHT & REGISTRATION DETAILS */}
        <div className="pt-4 border-t border-slate-200/90 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 text-[11px] text-slate-500 dark:text-slate-400 font-mono">
          <p className="leading-relaxed">
            &copy; 2026 TOOLSHUB PRO LIMITED &middot; Company No. 121226 &middot; <strong className="text-slate-800 dark:text-slate-200">Operated from Dhaka, Bangladesh</strong>
          </p>
        </div>

      </div>
    </footer>
  );
}
