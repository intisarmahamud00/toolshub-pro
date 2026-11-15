'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { FiShoppingCart, FiUser, FiMenu, FiX, FiSearch, FiChevronDown, FiSun, FiMoon, FiShield, FiHelpCircle } from 'react-icons/fi';
import useCartStore from '@/lib/cartStore';
import { useAuth } from '@/context/AuthContext';
import { CATEGORIES } from '@/lib/utils';
import Logo from './Logo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [toolsDropdown, setToolsDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [theme, setTheme] = useState('light');

  const itemCount = useCartStore((state) => state.getItemCount());
  const currency = useCartStore((state) => state.currency);
  const setCurrency = useCartStore((state) => state.setCurrency);

  useEffect(() => {
    const savedTheme = localStorage.getItem('toolshub_theme') || 'light';
    setTheme(savedTheme);
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('toolshub_theme', nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  const categories = CATEGORIES.filter(c => c.id !== 'all');

  return (
    <nav className="bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80 sticky top-0 z-50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand Logo Component */}
          <Link href="/">
            <Logo />
          </Link>

          {/* Quick Search Bar - Desktop */}
          <form onSubmit={handleSearch} className="hidden xl:flex flex-1 max-w-xs mx-6">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search tools & subscriptions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3.5 py-1.5 pl-9 bg-slate-100 dark:bg-slate-900 text-xs sm:text-sm text-slate-900 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all"
              />
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" size={15} />
            </div>
          </form>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center space-x-3.5 lg:space-x-4 text-xs font-semibold">
            {/* Tools Dropdown */}
            <div className="relative" onMouseLeave={() => setToolsDropdown(false)}>
              <button
                type="button"
                onClick={() => setToolsDropdown(!toolsDropdown)}
                onMouseEnter={() => setToolsDropdown(true)}
                className="flex items-center gap-1 text-slate-700 dark:text-slate-200 hover:text-cyan-500 py-2 transition-colors"
              >
                <span>Tools</span>
                <FiChevronDown size={13} className={`transition-transform duration-200 ${toolsDropdown ? 'rotate-180' : ''}`} />
              </button>

              {toolsDropdown && (
                <div className="absolute top-full left-0 w-64 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-2 z-50 animate-bounce-in">
                  <div className="px-3 py-1.5 border-b border-slate-100 dark:border-slate-800 text-[10px] uppercase font-mono font-bold text-slate-400">
                    AI & Creative Categories
                  </div>
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/products?category=${cat.id}`}
                      onClick={() => setToolsDropdown(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-cyan-500 transition-colors"
                    >
                      <span className="text-base">{cat.icon}</span>
                      <span className="text-xs font-medium">{cat.name}</span>
                    </Link>
                  ))}
                  <div className="pt-1 border-t border-slate-100 dark:border-slate-800">
                    <Link
                      href="/products"
                      onClick={() => setToolsDropdown(false)}
                      className="block px-3 py-2 rounded-xl text-center text-xs font-bold text-cyan-600 dark:text-cyan-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      View All 16+ Tools →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Direct Section Links */}
            <Link
              href="/#private-tools-section"
              className="text-indigo-600 dark:text-indigo-400 font-bold hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors flex items-center gap-1"
            >
              <span>🛡️ Private Tools</span>
            </Link>

            <Link
              href="/#shared-tools-section"
              className="text-cyan-700 dark:text-cyan-400 font-bold hover:text-cyan-800 dark:hover:text-cyan-300 transition-colors flex items-center gap-1"
            >
              <span>⚡ Shared Tools</span>
            </Link>

            {/* Ask Before You Pay Link */}
            <Link
              href="/#ask-first"
              className="text-amber-600 dark:text-amber-400 hover:underline transition-colors flex items-center gap-1 font-bold"
            >
              <span>Ask First</span>
            </Link>

            {/* Contact Us Link */}
            <Link
              href="/#contact-us"
              className="text-slate-700 dark:text-slate-200 hover:text-cyan-500 transition-colors"
            >
              Contact
            </Link>

            {/* Dual Currency Switcher */}
            <div className="flex items-center bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-0.5 text-[11px] font-semibold">
              <button
                onClick={() => setCurrency('BDT')}
                className={`px-2 py-0.5 rounded-lg transition-all ${
                  currency === 'BDT'
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                ৳ BDT
              </button>
              <button
                onClick={() => setCurrency('USD')}
                className={`px-2 py-0.5 rounded-lg transition-all ${
                  currency === 'USD'
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                $ USD
              </button>
            </div>

            {/* Dark / Light Mode Switcher */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-cyan-500 transition-colors"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <FiSun size={15} className="text-amber-400" /> : <FiMoon size={15} />}
            </button>

            {/* Shopping Cart */}
            <Link
              href="/cart"
              className="relative p-2 text-slate-700 dark:text-slate-300 hover:text-cyan-500 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 transition-colors"
              title="Shopping Cart"
            >
              <FiShoppingCart size={17} />
              {itemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 font-black text-[10px] w-4.5 h-4.5 flex items-center justify-center rounded-full shadow-md">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* Client Area (Customer Portal ONLY - Clean without extra icon) */}
            <Link
              href="/orders"
              className="px-4 py-2 text-xs font-bold rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500 shadow-md transition-all"
            >
              Client Area
            </Link>
          </div>

          {/* Mobile Right Icons */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={toggleTheme}
              className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300"
            >
              {theme === 'dark' ? <FiSun size={15} className="text-amber-400" /> : <FiMoon size={15} />}
            </button>

            <button
              onClick={() => setCurrency(currency === 'BDT' ? 'USD' : 'BDT')}
              className="px-2 py-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400"
            >
              {currency === 'BDT' ? '৳ BDT' : '$ USD'}
            </button>

            <Link href="/cart" className="relative p-2 text-slate-700 dark:text-slate-300">
              <FiShoppingCart size={18} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-cyan-500 text-slate-950 font-bold text-[9px] w-4 h-4 flex items-center justify-center rounded-full">
                  {itemCount}
                </span>
              )}
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-700 dark:text-slate-300"
            >
              {isOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <form onSubmit={handleSearch}>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search tools..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-3.5 py-2 pl-9 bg-slate-100 dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded-xl outline-none"
                />
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={15} />
              </div>
            </form>

            <div className="space-y-1 pt-1 text-xs font-medium">
              <Link
                href="/products"
                className="block px-3 py-2 rounded-lg text-slate-700 dark:text-slate-300 hover:text-cyan-500 hover:bg-slate-100 dark:hover:bg-slate-900"
                onClick={() => setIsOpen(false)}
              >
                ⚡ All Tools & Categories
              </Link>
              <Link
                href="/#private-tools-section"
                className="block px-3 py-2 rounded-lg font-bold text-indigo-600 dark:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-900"
                onClick={() => setIsOpen(false)}
              >
                🛡️ Private Tools (Own Email)
              </Link>
              <Link
                href="/#shared-tools-section"
                className="block px-3 py-2 rounded-lg font-bold text-cyan-700 dark:text-cyan-400 hover:bg-slate-100 dark:hover:bg-slate-900"
                onClick={() => setIsOpen(false)}
              >
                ⚡ Shared Tools (Budget Seats)
              </Link>
              <Link
                href="/#ask-first"
                className="block px-3 py-2 rounded-lg text-amber-500 font-bold hover:bg-slate-100 dark:hover:bg-slate-900"
                onClick={() => setIsOpen(false)}
              >
                💬 Ask Before You Pay
              </Link>
              <Link
                href="/#contact-us"
                className="block px-3 py-2 rounded-lg text-slate-700 dark:text-slate-300 hover:text-cyan-500 hover:bg-slate-100 dark:hover:bg-slate-900"
                onClick={() => setIsOpen(false)}
              >
                📞 Contact Us (WhatsApp, FB, TG, IG)
              </Link>
              <Link
                href="/orders"
                className="block px-3 py-2 rounded-lg font-bold text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/50"
                onClick={() => setIsOpen(false)}
              >
                Client Area
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
