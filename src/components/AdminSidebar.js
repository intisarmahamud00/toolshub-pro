'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiGrid, FiBox, FiShoppingBag, FiUsers, FiArrowLeft } from 'react-icons/fi';

const menuItems = [
  { href: '/admin', label: 'ড্যাশবোর্ড', icon: FiGrid },
  { href: '/admin/products', label: 'পণ্য ব্যবস্থাপনা', icon: FiBox },
  { href: '/admin/orders', label: 'অর্ডার ব্যবস্থাপনা', icon: FiShoppingBag },
  { href: '/admin/customers', label: 'গ্রাহক তালিকা', icon: FiUsers },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-6 hidden lg:block">
      <div className="mb-8">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <span>🔧</span> ToolsHub
        </h2>
        <p className="text-gray-400 text-xs mt-1">অ্যাডমিন প্যানেল</p>
      </div>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <item.icon size={18} />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-8 pt-8 border-t border-gray-800">
        <Link
          href="/"
          className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white transition-colors text-sm"
        >
          <FiArrowLeft size={18} />
          <span>মূল সাইটে ফিরুন</span>
        </Link>
      </div>
    </aside>
  );
}
