import Link from 'next/link';
import { CATEGORIES } from '@/lib/utils';

export default function CategorySection() {
  const displayCategories = CATEGORIES.filter(c => c.id !== 'all');

  return (
    <section className="py-14 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="text-cyan-700 dark:text-cyan-400 font-mono text-xs uppercase tracking-wider font-bold mb-1">
              Curated Catalog
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Tools Categories & Software Suites
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md">
            Find your exact AI assistant or digital creative asset package in just 2 clicks.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {displayCategories.map((category) => (
            <Link
              key={category.id}
              href={`/products?category=${category.id}`}
              className="group p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800/80 hover:border-cyan-400 hover:bg-white dark:hover:bg-slate-900 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <span className="text-3xl mb-3 block group-hover:scale-110 transition-transform">
                  {category.icon}
                </span>
                <h3 className="font-bold text-slate-900 dark:text-white text-xs group-hover:text-cyan-700 dark:group-hover:text-cyan-400 transition-colors leading-snug">
                  {category.name}
                </h3>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">{category.description}</p>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-200 dark:border-slate-800/60 flex items-center justify-between text-[10px] text-cyan-700 dark:text-cyan-400 font-bold">
                <span>{category.count} Tools</span>
                <span>→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
