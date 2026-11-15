import Link from 'next/link';

export const metadata = {
  title: 'Company & Legal | DIGITAVISION - Operated from Dhaka, Bangladesh',
  description: 'Premium SEO, AI and creative tools, shared or personal. Operated from Dhaka, Bangladesh.',
};

export default function CompanyPage() {
  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-cyan-600 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 transition-colors shadow-xs"
        >
          &larr; Back to Tools Store
        </Link>
        <span className="text-xs font-mono text-slate-400">Company &bull; Legal &bull; Payments</span>
      </div>

      {/* Main Container */}
      <div className="p-8 sm:p-12 rounded-3xl bg-[#FAF8F5] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-sm space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 p-0.5 shadow-md flex items-center justify-center">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                  <span className="text-cyan-400 font-black text-sm">DV</span>
                </div>
              </div>
              <div>
                <span className="text-xl font-black tracking-tight text-slate-950 dark:text-white">DIGITA<span className="text-rose-600 dark:text-rose-400">VISION</span></span>
                <div className="text-[9px] font-mono tracking-widest text-slate-500 uppercase font-bold">GROUP BUY SEO TOOLS</div>
              </div>
            </div>

            <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug pt-1">
              Premium SEO, AI and creative tools, <span className="italic font-serif text-rose-700 dark:text-rose-400">shared or personal.</span>
            </p>

            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              We don't sell cracked software, pirated license keys or stolen accounts.
            </p>

            <div className="space-y-1 text-xs font-mono pt-1 text-slate-800 dark:text-slate-200 font-medium">
              <div>
                <a href="mailto:admin@digitavision.com" className="hover:text-cyan-600 underline">admin@digitavision.com</a>
              </div>
              <div>
                <a href="tel:+8809639001122" className="hover:text-cyan-600 underline">+880 9639001122</a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 pt-1">
              <a href="#" className="hover:text-slate-900 underline">Facebook</a>
              <span>&middot;</span>
              <a href="#" className="hover:text-slate-900 underline">Instagram</a>
              <span>&middot;</span>
              <a href="#" className="hover:text-slate-900 underline">LinkedIn</a>
              <span>&middot;</span>
              <a href="#" className="hover:text-slate-900 underline">X</a>
              <span>&middot;</span>
              <a href="#" className="hover:text-slate-900 underline">Telegram</a>
              <span>&middot;</span>
              <a href="#" className="hover:text-slate-900 underline">WhatsApp channel</a>
            </div>
          </div>

          {/* 4 Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-8 text-xs">
            <div className="space-y-3">
              <h4 className="font-mono text-[11px] font-bold text-slate-400 uppercase tracking-wider">TOOLS</h4>
              <ul className="space-y-2.5">
                <li><Link href="/products" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 font-medium">All tools</Link></li>
                <li><Link href="/products" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 font-medium">Packs</Link></li>
                <li><Link href="/products" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 font-medium">Personal accounts</Link></li>
                <li><Link href="/#how-access-works" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 font-medium">Tool limits</Link></li>
                <li><Link href="/orders" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 font-medium">Request a tool</Link></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="font-mono text-[11px] font-bold text-slate-400 uppercase tracking-wider">COMPANY</h4>
              <ul className="space-y-2.5">
                <li><Link href="/#trust-verification" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 font-medium">Trust &amp; verification</Link></li>
                <li><Link href="/#how-access-works" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 font-medium">How it works</Link></li>
                <li><Link href="/#how-access-works" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 font-medium">Editorial policy</Link></li>
                <li><Link href="/#trust-verification" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 font-medium">How we check</Link></li>
                <li><Link href="/orders" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 font-medium">Affiliate program</Link></li>
                <li><Link href="/#contact-us" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 font-medium">Contact</Link></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="font-mono text-[11px] font-bold text-slate-400 uppercase tracking-wider">HELP</h4>
              <ul className="space-y-2.5">
                <li><Link href="/orders" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 font-medium">Help center</Link></li>
                <li><Link href="/#ask-first" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 font-medium">Blog</Link></li>
                <li><Link href="/#trust-verification" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 font-medium">Refund &amp; warranty policy</Link></li>
                <li><Link href="/#how-access-works" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 font-medium">Fair use policy</Link></li>
                <li><Link href="/orders" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 font-medium">Live chat</Link></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="font-mono text-[11px] font-bold text-slate-400 uppercase tracking-wider">LEGAL</h4>
              <ul className="space-y-2.5">
                <li><Link href="/#trust-verification" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 font-medium">Terms of service</Link></li>
                <li><Link href="/#trust-verification" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 font-medium">Privacy policy</Link></li>
                <li><Link href="/#trust-verification" className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 font-medium">Refund policy</Link></li>
                <li><span className="text-slate-700 dark:text-slate-300 hover:text-cyan-600 font-medium cursor-pointer">Cookie settings</span></li>
              </ul>
            </div>
          </div>
        </div>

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
              <span className="font-black text-[9px] tracking-wider uppercase text-slate-700 dark:text-slate-300">BANK TRANSFER</span>
            </div>

            <div className="h-8 px-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center shadow-xs">
              <span className="font-black text-[9px] tracking-wider uppercase text-amber-500">CRYPTO</span>
            </div>
          </div>
        </div>

        {/* SSLCOMMERZ LOGOS CONTAINER */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 sm:p-4 shadow-sm overflow-x-auto">
          <div className="min-w-[800px] flex items-center justify-between gap-3 text-xs opacity-90 grayscale hover:grayscale-0 transition-all">
            <div className="flex items-center gap-2 font-bold text-[10px] text-slate-600 dark:text-slate-300">
              <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800">City Bank</span>
              <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800">BRAC Bank</span>
              <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800">EBL</span>
              <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800">DBBL</span>
              <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800">Islami Bank</span>
              <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800">Trust Bank</span>
              <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800">MTB</span>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
              <span className="text-[9px] font-mono text-slate-400">Verified By</span>
              <span className="font-black text-xs text-blue-600 dark:text-cyan-400 tracking-tight">SSLCOMMERZ</span>
            </div>

            <div className="flex items-center gap-2 font-bold text-[10px] text-slate-600 dark:text-slate-300">
              <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-blue-700">VISA</span>
              <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-rose-600">Mastercard</span>
              <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-sky-600">AMEX</span>
              <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-pink-600">bKash</span>
              <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-orange-600">Nagad</span>
              <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-purple-600">Rocket</span>
              <span className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800">Upay</span>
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
    </div>
  );
}
