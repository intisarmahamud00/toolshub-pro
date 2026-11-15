'use client';

export default function Logo({ size = 'default' }) {
  const isSmall = size === 'small';

  return (
    <div className="flex items-center space-x-2.5 group">
      {/* Sleek SVG Vector Brand Mark */}
      <div className={`${isSmall ? 'w-8 h-8' : 'w-10 h-10'} rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 p-0.5 shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform duration-300`}>
        <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-blue-500/10" />
          <svg
            className={`${isSmall ? 'w-4 h-4' : 'w-5 h-5'} text-cyan-400`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Modern interconnected hexagonal nodes / power bolt */}
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="currentColor" fillOpacity="0.2" />
          </svg>
        </div>
      </div>

      {/* Typography */}
      <div>
        <div className="flex items-center gap-1.5 leading-none">
          <span className={`${isSmall ? 'text-lg' : 'text-xl'} font-black tracking-tight text-slate-900 dark:text-white`}>
            Tools<span className="text-cyan-500">Hub</span>
          </span>
          <span className="text-[9px] font-mono font-extrabold px-1.5 py-0.5 rounded bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 tracking-wider shadow-sm">
            PRO
          </span>
        </div>
        <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 font-medium tracking-tight hidden sm:block">
          Genuine AI & Creative Tools
        </p>
      </div>
    </div>
  );
}
