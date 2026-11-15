'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { DEMO_PRODUCTS, formatPrice, formatDate } from '@/lib/utils';
import {
  FiBox,
  FiShoppingBag,
  FiCheck,
  FiX,
  FiKey,
  FiToggleLeft,
  FiToggleRight,
  FiDollarSign,
  FiLock,
  FiShield,
  FiPlus,
  FiTrash2,
  FiExternalLink,
  FiCalendar,
  FiMessageSquare,
  FiImage
} from 'react-icons/fi';
import toast from 'react-hot-toast';

const USD_RATE = 130;

export default function AdminDashboardPage() {
  // Passcode authentication
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');

  // Orders and products
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState(DEMO_PRODUCTS);
  const [activeTab, setActiveTab] = useState('tools'); // 'tools' | 'orders' | 'inventory'
  const [orderFilter, setOrderFilter] = useState('all'); // 'all' | 'today' | 'month' | 'year' | 'pending'

  // Tool Creation form
  const [newTool, setNewTool] = useState({
    name: '',
    category_id: 'ai-writing',
    category_name: 'AI Writing & LLMs',
    tool_type: 'both', // 'both' | 'private' | 'shared'
    price_shared: '',
    price_personal: '',
    tagline: '',
    image_url: '',
    icon: '⚡',
    warranty: '30-Day Full Replacement',
    delivery_time: 'Instant (1-30 min)',
    is_in_stock: true,
  });

  // Credential Modal
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [credentialForm, setCredentialForm] = useState({
    login_id: '',
    password: '',
    access_url: 'https://chatgpt.com',
    instructions: 'Use the provided credentials to log in. Do not change passwords. 30-day replacement active.',
  });

  // Load state from localStorage / sessionStorage
  useEffect(() => {
    const authSession = sessionStorage.getItem('toolshub_admin_auth');
    if (authSession === 'true') {
      setIsAuthenticated(true);
    }

    const localOrders = JSON.parse(localStorage.getItem('toolshub_orders') || 'null');
    if (localOrders && localOrders.length > 0) {
      setOrders(localOrders);
    } else {
      // Seed rich orders for immediate Daily, Monthly, and Yearly calculations
      const now = Date.now();
      const seedOrders = [
        {
          id: 'ORD-781923',
          created_at: new Date(now - 3600000 * 2).toISOString(),
          customer_name: 'Tanvir Ahmed',
          customer_email: 'tanvir.dev@gmail.com',
          customer_whatsapp: '01712984567',
          items: [{ name: 'ChatGPT Plus (GPT-4o)', variant: 'Personal', price: 2400, quantity: 1 }],
          total_bdt: 2400,
          payment_method: 'bkash',
          transaction_id: 'BK991823XY',
          status: 'Approved',
          warranty_days_left: 30,
          credentials: {
            login_id: 'tanvir.dev@gmail.com (Personal Gmail Invite)',
            password: 'Team Access Activated via Official Email Link',
            access_url: 'https://chatgpt.com',
            instructions: 'Invitation link sent directly to your Gmail. Accept the team invite and log in with your personal credentials.'
          }
        },
        {
          id: 'ORD-892301',
          created_at: new Date(now - 3600000 * 5).toISOString(),
          customer_name: 'Alex Morgan',
          customer_email: 'alex@creativestudio.io',
          customer_whatsapp: '01812345678',
          items: [{ name: 'Claude 3.5 Sonnet Pro', variant: 'Shared', price: 650, quantity: 1 }],
          total_bdt: 650,
          payment_method: 'nagad',
          transaction_id: 'NG4401923A',
          status: 'Pending',
          warranty_days_left: 30,
          credentials: null
        },
        {
          id: 'ORD-651209',
          created_at: new Date(now - 86400000 * 3).toISOString(),
          customer_name: 'Nusrat Jahan',
          customer_email: 'nusrat.designer@outlook.com',
          customer_whatsapp: '01988223344',
          items: [{ name: 'Midjourney Pro / Standard', variant: 'Personal', price: 3600, quantity: 1 }],
          total_bdt: 3600,
          payment_method: 'binance',
          transaction_id: 'BINANCE-9948102',
          status: 'Approved',
          warranty_days_left: 27,
          credentials: {
            login_id: 'discord_pro_nusrat@toolshub.io',
            password: 'MjPro@2026Secure!',
            access_url: 'https://discord.com',
            instructions: 'Use assigned private bot channel. 30 GPU fast hours loaded.'
          }
        },
        {
          id: 'ORD-541298',
          created_at: new Date(now - 86400000 * 7).toISOString(),
          customer_name: 'Rafiqul Islam',
          customer_email: 'rafiqul.seo@agency.bd',
          customer_whatsapp: '01677334455',
          items: [{ name: 'Semrush Guru Plan', variant: 'Shared', price: 490, quantity: 1 }],
          total_bdt: 490,
          payment_method: 'bkash',
          transaction_id: 'BK77341902',
          status: 'Approved',
          warranty_days_left: 23,
          credentials: {
            login_id: 'semrush_user41@toolshub.pro',
            password: 'Pass@9941#Hub',
            access_url: 'https://semrush.com',
            instructions: 'Login via portable browser session. Do not modify account team limits.'
          }
        },
        {
          id: 'ORD-432109',
          created_at: new Date(now - 86400000 * 35).toISOString(),
          customer_name: 'Sadia Khan',
          customer_email: 'sadia.marketing@gmail.com',
          customer_whatsapp: '01755112233',
          items: [{ name: 'Canva Pro (Edu/Private)', variant: 'Personal', price: 490, quantity: 1 }],
          total_bdt: 490,
          payment_method: 'nagad',
          transaction_id: 'NG44102938',
          status: 'Approved',
          warranty_days_left: 330,
          credentials: {
            login_id: 'sadia.marketing@gmail.com (Canva Team Invite)',
            password: 'Accepted Canva Enterprise Team',
            access_url: 'https://canva.com',
            instructions: 'Unlimited brand kits and Magic Studio unlocked on personal account.'
          }
        },
        {
          id: 'ORD-321098',
          created_at: new Date(now - 86400000 * 70).toISOString(),
          customer_name: 'Farhan Chowdhury',
          customer_email: 'farhan.fullstack@dev.co',
          customer_whatsapp: '01844990011',
          items: [{ name: 'Runway Gen-2 & Gen-3', variant: 'Personal', price: 3200, quantity: 1 }],
          total_bdt: 3200,
          payment_method: 'binance',
          transaction_id: 'BINANCE-8810291',
          status: 'Approved',
          warranty_days_left: 0,
          credentials: {
            login_id: 'farhan.fullstack@dev.co (Runway Gen-3)',
            password: 'Full Private Token',
            access_url: 'https://runwayml.com',
            instructions: 'Unlimited generation credits renewed.'
          }
        }
      ];
      setOrders(seedOrders);
      localStorage.setItem('toolshub_orders', JSON.stringify(seedOrders));
    }

    // Load custom products
    const custom = JSON.parse(localStorage.getItem('toolshub_custom_products') || '[]');
    if (custom.length > 0) {
      setProducts([...custom, ...DEMO_PRODUCTS]);
    }

    // Load stock overrides
    const stockOverrides = JSON.parse(localStorage.getItem('toolshub_stock_overrides') || '{}');
    if (Object.keys(stockOverrides).length > 0) {
      setProducts((prev) =>
        prev.map((p) => (stockOverrides[p.id] !== undefined ? { ...p, is_in_stock: stockOverrides[p.id] } : p))
      );
    }
  }, []);

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (passcode.trim() === 'admin789' || passcode.trim() === 'toolshub2024') {
      setIsAuthenticated(true);
      sessionStorage.setItem('toolshub_admin_auth', 'true');
      toast.success('Admin authentication verified!');
    } else {
      toast.error('Invalid security passcode!');
    }
  };

  const handleToggleStock = (productId) => {
    setProducts((prev) => {
      const updated = prev.map((p) => {
        if (p.id === productId) {
          const newStatus = !(p.is_in_stock !== false);
          toast.success(`${p.name} stock is now ${newStatus ? 'In Stock (Live)' : 'Out of Stock'}`);
          return { ...p, is_in_stock: newStatus };
        }
        return p;
      });

      const overrides = {};
      updated.forEach((p) => { overrides[p.id] = p.is_in_stock; });
      localStorage.setItem('toolshub_stock_overrides', JSON.stringify(overrides));
      return updated;
    });
  };

  const handleCreateTool = (e) => {
    e.preventDefault();
    if (!newTool.name.trim()) {
      toast.error('Please enter a tool name!');
      return;
    }

    const created = {
      id: 'tool-' + Date.now(),
      name: newTool.name.trim(),
      tagline: newTool.tagline.trim() || 'Premium genuine access with verified login credentials',
      category_id: newTool.category_id,
      category_name: newTool.category_name,
      tool_type: newTool.tool_type,
      price_shared: newTool.tool_type === 'private' ? 0 : (parseInt(newTool.price_shared) || 0),
      price_personal: newTool.tool_type === 'shared' ? 0 : (parseInt(newTool.price_personal) || 0),
      is_in_stock: newTool.is_in_stock,
      warranty: newTool.warranty || '30-Day Full Replacement',
      delivery_time: newTool.delivery_time || 'Instant (1-30 min)',
      rating: 5.0,
      reviews_count: 1,
      icon: newTool.icon || '⚡',
      image_url: newTool.image_url.trim(),
      is_custom: true,
      created_at: new Date().toISOString()
    };

    const existingCustom = JSON.parse(localStorage.getItem('toolshub_custom_products') || '[]');
    const updatedCustom = [created, ...existingCustom];
    localStorage.setItem('toolshub_custom_products', JSON.stringify(updatedCustom));

    setProducts([created, ...products]);
    setNewTool({
      name: '',
      category_id: 'ai-writing',
      category_name: 'AI Writing & LLMs',
      tool_type: 'both',
      price_shared: '',
      price_personal: '',
      tagline: '',
      image_url: '',
      icon: '⚡',
      warranty: '30-Day Full Replacement',
      delivery_time: 'Instant (1-30 min)',
      is_in_stock: true,
    });

    toast.success(`🎉 "${created.name}" published to ToolsHub store!`);
  };

  const handleDeleteCustomTool = (toolId) => {
    if (!confirm('Are you sure you want to remove this tool from the live store?')) return;
    const existingCustom = JSON.parse(localStorage.getItem('toolshub_custom_products') || '[]');
    const filteredCustom = existingCustom.filter((t) => t.id !== toolId);
    localStorage.setItem('toolshub_custom_products', JSON.stringify(filteredCustom));

    setProducts(products.filter((t) => t.id !== toolId));
    toast.success('Tool removed from store.');
  };

  const handleOpenApproveModal = (order) => {
    setSelectedOrder(order);
    const itemName = order.items?.[0]?.name || 'Tool';
    const isPersonal = order.items?.[0]?.variant === 'Personal';

    if (order.credentials) {
      setCredentialForm({ ...order.credentials });
    } else {
      setCredentialForm({
        login_id: isPersonal ? `${order.customer_email} (Official Team Upgrade)` : `user_${order.id.toLowerCase()}@toolshub.pro`,
        password: isPersonal ? 'Check your Gmail for official team invite link' : `Pass@${Math.floor(1000 + Math.random() * 9000)}#Hub`,
        access_url: itemName.toLowerCase().includes('midjourney') ? 'https://discord.com' : 'https://chatgpt.com',
        instructions: isPersonal
          ? 'An official team invite has been sent to your email. Click Accept to link your personal private account.'
          : '1 User per 1 device. Do not modify account passwords. Full 30-day warranty coverage.',
      });
    }
  };

  const handleConfirmApproval = () => {
    if (!selectedOrder) return;

    const updated = orders.map((o) => {
      if (o.id === selectedOrder.id) {
        return {
          ...o,
          status: 'Approved',
          credentials: { ...credentialForm },
          warranty_days_left: 30,
        };
      }
      return o;
    });

    setOrders(updated);
    localStorage.setItem('toolshub_orders', JSON.stringify(updated));
    toast.success(`Order ${selectedOrder.id} approved and credentials unlocked in Client Area!`);
    setSelectedOrder(null);
  };

  // ---------------------------------------------------------------------------
  // FINANCIAL SALES CALCULATIONS (DAILY, MONTHLY, YEARLY, ALL-TIME)
  // ---------------------------------------------------------------------------
  const now = new Date();
  const curDay = now.getDate();
  const curMonth = now.getMonth();
  const curYear = now.getFullYear();

  let dailyTotalBDT = 0;
  let dailyOrdersCount = 0;

  let monthlyTotalBDT = 0;
  let monthlyOrdersCount = 0;

  let yearlyTotalBDT = 0;
  let yearlyOrdersCount = 0;

  let allTimeTotalBDT = 0;

  orders.forEach((o) => {
    const d = new Date(o.created_at || Date.now());
    const amt = Number(o.total_bdt) || 0;
    allTimeTotalBDT += amt;

    if (d.getFullYear() === curYear) {
      yearlyTotalBDT += amt;
      yearlyOrdersCount++;

      if (d.getMonth() === curMonth) {
        monthlyTotalBDT += amt;
        monthlyOrdersCount++;

        if (d.getDate() === curDay) {
          dailyTotalBDT += amt;
          dailyOrdersCount++;
        }
      }
    }
  });

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Filtered orders table
  const filteredOrders = orders.filter((o) => {
    const d = new Date(o.created_at || Date.now());
    if (orderFilter === 'today') {
      return d.getFullYear() === curYear && d.getMonth() === curMonth && d.getDate() === curDay;
    }
    if (orderFilter === 'month') {
      return d.getFullYear() === curYear && d.getMonth() === curMonth;
    }
    if (orderFilter === 'year') {
      return d.getFullYear() === curYear;
    }
    if (orderFilter === 'pending') {
      return o.status === 'Pending';
    }
    return true; // 'all'
  });

  // If not authenticated via secret code, display security gate
  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-16 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 shadow-sm text-center space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-500/40 flex items-center justify-center text-amber-600 dark:text-amber-400 mx-auto text-2xl">
            <FiLock />
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white">Private Operations Panel</h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Restricted to ToolsHub authorized administrators. Enter your security passcode to proceed.
            </p>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <input
                type="password"
                required
                placeholder="Enter Admin Passcode (Default: admin789)"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs font-mono text-center placeholder-slate-400 focus:outline-none focus:border-cyan-500"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs transition-colors shadow-sm"
            >
              Verify Passcode & Access Panel
            </button>
          </form>

          <Link href="/" className="inline-block text-xs text-slate-500 hover:text-slate-700">
            ← Return to Public Website
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen">
      {/* Admin Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-400 border border-amber-300">
              SECRET ADMIN ACCESS
            </span>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 border border-emerald-300">
              Passcode: admin789
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
            🛠️ ToolsHub Pro Admin Master Center
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Real-time daily/monthly/yearly sales revenue analytics, direct frontend tool addition with images, and user purchase verification.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/orders"
            className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold border border-slate-200 dark:border-slate-800 shadow-sm"
          >
            👤 Client Area
          </Link>
          <Link
            href="/"
            className="px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-sm"
          >
            🛒 Public Store
          </Link>
          <button
            onClick={() => { sessionStorage.removeItem('toolshub_admin_auth'); setIsAuthenticated(false); }}
            className="px-3.5 py-2 rounded-xl bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-400 text-xs font-bold border border-rose-200 dark:border-rose-900"
          >
            🔒 Lock Panel
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 1. FINANCIAL SALES ANALYTICS (DAILY, MONTHLY, YEARLY, ALL-TIME)          */}
      {/* ========================================================================= */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs font-mono uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">
            📈 Live Revenue Financials
          </h2>
          <span className="text-[11px] font-bold text-cyan-600 dark:text-cyan-400">
            Auto-calculated from customer transactions
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Daily */}
          <div
            onClick={() => { setActiveTab('orders'); setOrderFilter('today'); }}
            className="cursor-pointer p-5 rounded-3xl bg-white dark:bg-slate-900 border border-cyan-200 dark:border-cyan-900/60 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/10 transition-all shadow-sm group"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-cyan-50 dark:bg-cyan-950 text-cyan-700 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-800">
                📅 Today's Sales (Daily)
              </span>
              <span className="text-xs text-slate-400 group-hover:text-cyan-600">Filter ↗</span>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">
                ৳{dailyTotalBDT.toLocaleString()}
              </div>
              <div className="text-xs font-bold text-cyan-700 dark:text-cyan-400 font-mono mt-0.5">
                ${(dailyTotalBDT / USD_RATE).toFixed(2)}
              </div>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 font-medium">
              {dailyOrdersCount} order{dailyOrdersCount === 1 ? '' : 's'} today
            </p>
          </div>

          {/* Card 2: Monthly */}
          <div
            onClick={() => { setActiveTab('orders'); setOrderFilter('month'); }}
            className="cursor-pointer p-5 rounded-3xl bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-900/60 hover:border-indigo-400 hover:shadow-lg hover:shadow-indigo-500/10 transition-all shadow-sm group"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
                🗓️ This Month's Sales (Monthly)
              </span>
              <span className="text-xs text-slate-400 group-hover:text-indigo-600">Filter ↗</span>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">
                ৳{monthlyTotalBDT.toLocaleString()}
              </div>
              <div className="text-xs font-bold text-indigo-700 dark:text-indigo-400 font-mono mt-0.5">
                ${(monthlyTotalBDT / USD_RATE).toFixed(2)}
              </div>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 font-medium">
              {monthlyOrdersCount} orders in {monthNames[curMonth]}
            </p>
          </div>

          {/* Card 3: Yearly */}
          <div
            onClick={() => { setActiveTab('orders'); setOrderFilter('year'); }}
            className="cursor-pointer p-5 rounded-3xl bg-white dark:bg-slate-900 border border-purple-200 dark:border-purple-900/60 hover:border-purple-400 hover:shadow-lg hover:shadow-purple-500/10 transition-all shadow-sm group"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-400 border border-purple-200 dark:border-purple-800">
                📈 This Year's Sales (Yearly)
              </span>
              <span className="text-xs text-slate-400 group-hover:text-purple-600">Filter ↗</span>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">
                ৳{yearlyTotalBDT.toLocaleString()}
              </div>
              <div className="text-xs font-bold text-purple-700 dark:text-purple-400 font-mono mt-0.5">
                ${(yearlyTotalBDT / USD_RATE).toFixed(2)}
              </div>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 font-medium">
              {yearlyOrdersCount} orders in {curYear}
            </p>
          </div>

          {/* Card 4: All-Time Lifetime */}
          <div
            onClick={() => { setActiveTab('orders'); setOrderFilter('all'); }}
            className="cursor-pointer p-5 rounded-3xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-900/60 hover:border-emerald-400 hover:shadow-lg hover:shadow-emerald-500/10 transition-all shadow-sm group"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                💎 All-Time Lifetime Revenue
              </span>
              <span className="text-xs text-slate-400 group-hover:text-emerald-600">View All ↗</span>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">
                ৳{allTimeTotalBDT.toLocaleString()}
              </div>
              <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400 font-mono mt-0.5">
                ${(allTimeTotalBDT / USD_RATE).toFixed(2)}
              </div>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 font-medium">
              {orders.length} total customer purchases
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6 border-b border-slate-200 dark:border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('tools')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
            activeTab === 'tools'
              ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-sm'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 border border-slate-200 dark:border-slate-800'
          }`}
        >
          <FiPlus size={14} />
          <span>Add & Manage Tools</span>
          <span className="px-1.5 py-0.2 rounded-full bg-cyan-900 text-[10px]">{products.length}</span>
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
            activeTab === 'orders'
              ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-sm'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 border border-slate-200 dark:border-slate-800'
          }`}
        >
          <FiShoppingBag size={14} />
          <span>Customer Purchases & Orders</span>
          <span className="px-1.5 py-0.2 rounded-full bg-slate-200 dark:bg-slate-800 text-[10px]">{orders.length}</span>
        </button>

        <button
          onClick={() => setActiveTab('inventory')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
            activeTab === 'inventory'
              ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-sm'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 border border-slate-200 dark:border-slate-800'
          }`}
        >
          <FiBox size={14} />
          <span>Live Stock Switch</span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: ADD & MANAGE TOOLS (FRONTEND CREATOR + CATALOG)                    */}
      {/* ========================================================================= */}
      {activeTab === 'tools' && (
        <div className="space-y-8">
          {/* Create Tool Form */}
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm p-6 sm:p-8">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-cyan-50 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-800">
                  FRONTEND TOOL CREATOR
                </span>
                <h3 className="text-xl font-black text-slate-900 dark:text-white mt-1">
                  ➕ Add New Tool / Product to ToolsHub
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Directly input tool pricing, category, details, and product image URL. Published live immediately!
                </p>
              </div>
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <span>●</span> Instant Storefront Sync
              </span>
            </div>

            <form onSubmit={handleCreateTool} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                {/* Tool Name */}
                <div>
                  <label className="block text-slate-800 dark:text-slate-200 font-bold mb-1">
                    Tool / Service Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Cursor Pro AI or Perplexity Pro"
                    value={newTool.name}
                    onChange={(e) => setNewTool({ ...newTool, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-medium focus:outline-none focus:border-cyan-500"
                  />
                </div>

                {/* Tool Plan Availability Type */}
                <div>
                  <label className="block text-slate-800 dark:text-slate-200 font-bold mb-1">
                    Tool Plan Type (Shared or Private?) *
                  </label>
                  <select
                    value={newTool.tool_type}
                    onChange={(e) => {
                      const t = e.target.value;
                      setNewTool({
                        ...newTool,
                        tool_type: t,
                        price_shared: t === 'private' ? '0' : newTool.price_shared,
                        price_personal: t === 'shared' ? '0' : newTool.price_personal,
                      });
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-cyan-400 dark:border-cyan-600 text-slate-900 dark:text-white font-bold focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  >
                    <option value="both">💎 Both Plans (Private & Shared Available)</option>
                    <option value="private">🛡️ Private Account Only (Personal Email)</option>
                    <option value="shared">⚡ Shared Tool Only (1-Device Budget Seat)</option>
                  </select>
                </div>

                {/* Category */}
                <div>
                  <label className="block text-slate-800 dark:text-slate-200 font-bold mb-1">
                    Tool Category *
                  </label>
                  <select
                    value={newTool.category_id}
                    onChange={(e) => {
                      const sel = e.target.selectedOptions[0]?.text || 'AI Writing';
                      setNewTool({ ...newTool, category_id: e.target.value, category_name: sel });
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-medium focus:outline-none focus:border-cyan-500"
                  >
                    <option value="ai-writing">AI Writing & LLMs (ChatGPT, Claude)</option>
                    <option value="ai-image">AI Image & Creative (Midjourney, Leonardo)</option>
                    <option value="seo-marketing">SEO & Marketing (Semrush, Ahrefs)</option>
                    <option value="design-bundles">Design & Bundles (Canva, Envato)</option>
                    <option value="developer-coding">Developer & Coding (Cursor, Copilot)</option>
                    <option value="productivity">Productivity & Cloud (Notion, Google One)</option>
                  </select>
                </div>

                {/* Shared Price */}
                <div className={`transition-opacity ${newTool.tool_type === 'private' ? 'opacity-40' : ''}`}>
                  <label className="block text-slate-800 dark:text-slate-200 font-bold mb-1">
                    Shared Seat Price (BDT ৳) {newTool.tool_type !== 'private' && <span className="text-cyan-600">*</span>}
                  </label>
                  <input
                    type="number"
                    disabled={newTool.tool_type === 'private'}
                    required={newTool.tool_type !== 'private'}
                    placeholder={newTool.tool_type === 'private' ? 'N/A (Private Only)' : 'e.g. 550'}
                    value={newTool.price_shared}
                    onChange={(e) => setNewTool({ ...newTool, price_shared: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-mono font-bold focus:outline-none focus:border-cyan-500 disabled:cursor-not-allowed"
                  />
                  {newTool.tool_type === 'private' && (
                    <span className="text-[10px] text-slate-400 mt-0.5 block">Not applicable for Private Only tools</span>
                  )}
                </div>

                {/* Personal Price */}
                <div className={`transition-opacity ${newTool.tool_type === 'shared' ? 'opacity-40' : ''}`}>
                  <label className="block text-slate-800 dark:text-slate-200 font-bold mb-1">
                    Personal Account Price (BDT ৳) {newTool.tool_type !== 'shared' && <span className="text-indigo-600">*</span>}
                  </label>
                  <input
                    type="number"
                    disabled={newTool.tool_type === 'shared'}
                    required={newTool.tool_type !== 'shared'}
                    placeholder={newTool.tool_type === 'shared' ? 'N/A (Shared Only)' : 'e.g. 2400'}
                    value={newTool.price_personal}
                    onChange={(e) => setNewTool({ ...newTool, price_personal: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-mono font-bold focus:outline-none focus:border-cyan-500 disabled:cursor-not-allowed"
                  />
                  {newTool.tool_type === 'shared' && (
                    <span className="text-[10px] text-slate-400 mt-0.5 block">Not applicable for Shared Only tools</span>
                  )}
                </div>

                {/* Image URL */}
                <div>
                  <label className="block text-slate-800 dark:text-slate-200 font-bold mb-1">
                    Tool Image / Logo URL (Optional)
                  </label>
                  <input
                    type="url"
                    placeholder="https://example.com/logo.png"
                    value={newTool.image_url}
                    onChange={(e) => setNewTool({ ...newTool, image_url: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-[11px] focus:outline-none focus:border-cyan-500"
                  />
                </div>

                {/* Icon Emoji */}
                <div>
                  <label className="block text-slate-800 dark:text-slate-200 font-bold mb-1">
                    Or Pick Icon / Emoji
                  </label>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      maxLength={4}
                      value={newTool.icon}
                      onChange={(e) => setNewTool({ ...newTool, icon: e.target.value })}
                      className="w-14 px-2 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-center text-lg focus:outline-none focus:border-cyan-500"
                    />
                    <div className="flex gap-1 overflow-x-auto py-1">
                      {['🤖', '🧠', '🎨', '📈', '💻', '💎'].map((em) => (
                        <button
                          key={em}
                          type="button"
                          onClick={() => setNewTool({ ...newTool, icon: em })}
                          className="px-1.5 py-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-cyan-100 text-base"
                        >
                          {em}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Tagline */}
                <div className="md:col-span-2">
                  <label className="block text-slate-800 dark:text-slate-200 font-bold mb-1">
                    Tagline & Product Details *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 100% Private, Dedicated Workspace, 30-Day Full Warranty"
                    value={newTool.tagline}
                    onChange={(e) => setNewTool({ ...newTool, tagline: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                {/* Warranty */}
                <div>
                  <label className="block text-slate-800 dark:text-slate-200 font-bold mb-1">
                    Warranty Term
                  </label>
                  <input
                    type="text"
                    value={newTool.warranty}
                    onChange={(e) => setNewTool({ ...newTool, warranty: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              {/* In Stock & Mini Preview */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-800 dark:text-slate-200">
                  <input
                    type="checkbox"
                    checked={newTool.is_in_stock}
                    onChange={(e) => setNewTool({ ...newTool, is_in_stock: e.target.checked })}
                    className="w-4 h-4 rounded text-cyan-600 focus:ring-cyan-500"
                  />
                  <span>Mark as &quot;In Stock&quot; (Immediately purchasable)</span>
                </label>

                <div className="text-xs flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <span>Card Preview:</span>
                  <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <span>{newTool.icon}</span>
                    <span>{newTool.name || 'New Tool'}</span>
                    <span className="text-indigo-600 dark:text-indigo-400 font-mono font-bold">
                      ৳{newTool.price_personal || 0}
                    </span>
                  </span>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    setNewTool({
                      name: '',
                      category_id: 'ai-writing',
                      category_name: 'AI Writing & LLMs',
                      price_shared: '',
                      price_personal: '',
                      tagline: '',
                      image_url: '',
                      icon: '⚡',
                      warranty: '30-Day Full Replacement',
                      delivery_time: 'Instant (1-30 min)',
                      is_in_stock: true,
                    })
                  }
                  className="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-200 transition-colors"
                >
                  Clear Form
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-black text-xs shadow-md shadow-cyan-600/20 transition-all flex items-center gap-2"
                >
                  <FiPlus size={14} />
                  <span>Save & Publish Tool to Store</span>
                </button>
              </div>
            </form>
          </div>

          {/* Active Tools Catalog Table */}
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
            <div className="p-4 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="font-bold text-xs uppercase tracking-wider text-slate-800 dark:text-slate-300">
                🛠️ Catalog Management & Live Stock Switch
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {products.length} Tools in Storefront
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 font-mono text-[10px] uppercase border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="p-4">Tool</th>
                    <th className="p-4">Plan Type</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Shared Price</th>
                    <th className="p-4">Personal Price</th>
                    <th className="p-4">Live Stock</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {products.map((p) => {
                    const inStock = p.is_in_stock !== false;
                    const typeBadge =
                      p.tool_type === 'private' ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                          🛡️ Private Only
                        </span>
                      ) : p.tool_type === 'shared' ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-50 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800">
                          ⚡ Shared Only
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                          💎 Both Plans
                        </span>
                      );

                    return (
                      <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                        <td className="p-4 flex items-center gap-2.5">
                          {p.image_url ? (
                            <img
                              src={p.image_url}
                              alt={p.name}
                              className="w-8 h-8 object-contain rounded-lg p-0.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                              onError={(e) => { e.currentTarget.style.display = 'none'; }}
                            />
                          ) : (
                            <span className="text-xl">{p.icon || '⚡'}</span>
                          )}
                          <div>
                            <p className="font-bold text-slate-900 dark:text-white">{p.name}</p>
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1">{p.tagline}</p>
                          </div>
                        </td>
                        <td className="p-4">{typeBadge}</td>
                        <td className="p-4 text-slate-600 dark:text-slate-400 font-mono text-[11px]">
                          {p.category_name || p.category_id}
                        </td>
                        <td className="p-4 font-mono font-bold text-cyan-700 dark:text-cyan-400">
                          {p.tool_type === 'private' ? (
                            <span className="text-slate-400 text-[10px]">N/A</span>
                          ) : (
                            '৳' + p.price_shared
                          )}
                        </td>
                        <td className="p-4 font-mono font-bold text-indigo-700 dark:text-indigo-400">
                          {p.tool_type === 'shared' ? (
                            <span className="text-slate-400 text-[10px]">N/A</span>
                          ) : (
                            '৳' + p.price_personal
                          )}
                        </td>
                        <td className="p-4">
                          <button
                            onClick={() => handleToggleStock(p.id)}
                            className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1.5 ${
                              inStock
                                ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 border border-emerald-300'
                                : 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-400 border border-rose-300'
                            }`}
                          >
                            {inStock ? <FiToggleRight size={16} /> : <FiToggleLeft size={16} />}
                            <span>{inStock ? 'In Stock' : 'Out of Stock'}</span>
                          </button>
                        </td>
                        <td className="p-4 text-right">
                          {p.is_custom ? (
                            <button
                              onClick={() => handleDeleteCustomTool(p.id)}
                              className="px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-950 hover:bg-rose-100 text-rose-700 dark:text-rose-400 text-[10px] font-bold border border-rose-200 dark:border-rose-900 transition-colors inline-flex items-center gap-1"
                            >
                              <FiTrash2 size={12} />
                              <span>Delete</span>
                            </button>
                          ) : (
                            <span className="text-[10px] text-slate-400 font-mono">Preset Tool</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: CUSTOMER PURCHASES, TOOL SELECTIONS & AMOUNT PAID                  */}
      {/* ========================================================================= */}
      {activeTab === 'orders' && (
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          {/* Header & Filter Controls */}
          <div className="p-4 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <span className="font-bold text-xs uppercase tracking-wider text-slate-800 dark:text-slate-300">
                👥 Customer Purchases & Payment Tracking
              </span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Inspect which user purchased which tool, their payment method & TrxID, and approve access.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <button
                onClick={() => setOrderFilter('all')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                  orderFilter === 'all'
                    ? 'bg-cyan-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                All Orders ({orders.length})
              </button>
              <button
                onClick={() => setOrderFilter('today')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                  orderFilter === 'today'
                    ? 'bg-cyan-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                📅 Today&apos;s Sales
              </button>
              <button
                onClick={() => setOrderFilter('month')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                  orderFilter === 'month'
                    ? 'bg-cyan-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                🗓️ This Month
              </button>
              <button
                onClick={() => setOrderFilter('year')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                  orderFilter === 'year'
                    ? 'bg-cyan-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                📈 This Year
              </button>
              <button
                onClick={() => setOrderFilter('pending')}
                className={`px-2.5 py-1 rounded-lg font-bold border transition-all ${
                  orderFilter === 'pending'
                    ? 'bg-amber-500 text-white border-amber-500 shadow-sm'
                    : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-400 border-amber-300'
                }`}
              >
                ⏳ Pending Review
              </button>
            </div>
          </div>

          {/* Customer Orders Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 font-mono text-[10px] uppercase border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="p-4">Order ID & Date</th>
                  <th className="p-4">Customer Details</th>
                  <th className="p-4">Tool Purchased & Variant</th>
                  <th className="p-4">User Paid Amount</th>
                  <th className="p-4">Payment & TrxID</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Action / Delivery</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-xs text-slate-500 dark:text-slate-400">
                      No orders found under selected filter ({orderFilter.toUpperCase()}).
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((o) => {
                    const cleanPhone = (o.customer_whatsapp || '').replace(/[^0-9]/g, '');
                    return (
                      <tr key={o.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                        {/* ID & Date */}
                        <td className="p-4">
                          <span className="font-mono font-bold text-slate-900 dark:text-white">{o.id}</span>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                            {formatDate(o.created_at)}
                          </p>
                        </td>

                        {/* Customer */}
                        <td className="p-4">
                          <p className="font-bold text-slate-900 dark:text-white text-xs">{o.customer_name}</p>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400">{o.customer_email}</p>
                          {o.customer_whatsapp ? (
                            <a
                              href={`https://wa.me/880${cleanPhone}`}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-[10px] text-emerald-600 dark:text-emerald-400 font-mono font-bold hover:underline mt-0.5"
                            >
                              <FiMessageSquare size={10} />
                              <span>WA: {o.customer_whatsapp}</span>
                            </a>
                          ) : (
                            <span className="text-[10px] text-slate-400">No WhatsApp</span>
                          )}
                        </td>

                        {/* Tool Purchased */}
                        <td className="p-4">
                          {o.items?.map((item, idx) => {
                            const isPersonal = item.variant === 'Personal';
                            return (
                              <div key={idx} className="my-1">
                                <p className="font-bold text-slate-900 dark:text-white">{item.name}</p>
                                <span
                                  className={`inline-block mt-0.5 text-[9px] font-mono font-bold px-2 py-0.5 rounded-full ${
                                    isPersonal
                                      ? 'bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800'
                                      : 'bg-cyan-50 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800'
                                  }`}
                                >
                                  {isPersonal ? '🛡️ Private (Own Email)' : '⚡ Shared Seat'}
                                </span>
                              </div>
                            );
                          })}
                        </td>

                        {/* Amount Paid */}
                        <td className="p-4">
                          <div className="font-mono font-black text-sm text-slate-900 dark:text-white">
                            ৳{Number(o.total_bdt).toLocaleString()}
                          </div>
                          <div className="text-[10px] font-mono font-bold text-cyan-700 dark:text-cyan-400">
                            ${(Number(o.total_bdt) / USD_RATE).toFixed(2)}
                          </div>
                        </td>

                        {/* Payment & TrxID */}
                        <td className="p-4">
                          <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-950 text-slate-800 dark:text-slate-200 font-mono font-bold uppercase text-[10px] border border-slate-200 dark:border-slate-800">
                            {o.payment_method}
                          </span>
                          <p
                            className="font-mono font-bold text-amber-600 dark:text-amber-400 text-xs mt-1 select-all cursor-pointer"
                            title="Click to copy"
                            onClick={() => {
                              navigator.clipboard.writeText(o.transaction_id);
                              toast.success(`TrxID copied: ${o.transaction_id}`);
                            }}
                          >
                            {o.transaction_id}
                          </p>
                        </td>

                        {/* Status */}
                        <td className="p-4">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                              o.status === 'Approved'
                                ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800'
                                : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-400 border border-amber-300 dark:border-amber-800'
                            }`}
                          >
                            {o.status === 'Approved' ? '✓ Approved' : '⏳ Pending'}
                          </span>
                        </td>

                        {/* Action */}
                        <td className="p-4 text-right">
                          {o.status === 'Pending' ? (
                            <button
                              onClick={() => handleOpenApproveModal(o)}
                              className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs shadow-md shadow-cyan-600/20 transition-all flex items-center gap-1.5 ml-auto"
                            >
                              <FiKey size={12} />
                              <span>Approve & Deliver</span>
                            </button>
                          ) : (
                            <button
                              onClick={() => handleOpenApproveModal(o)}
                              className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 text-[11px] font-bold transition-colors ml-auto flex items-center gap-1"
                            >
                              <FiCheck size={12} className="text-emerald-600" />
                              <span>Credentials</span>
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: LIVE STOCK TOGGLE SWITCH                                           */}
      {/* ========================================================================= */}
      {activeTab === 'inventory' && (
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          <div className="p-4 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 font-bold text-xs uppercase tracking-wider text-slate-800 dark:text-slate-300 flex items-center justify-between">
            <span>One-Click Stock Switch (is_in_stock: true/false)</span>
            <span className="text-xs text-slate-500 font-normal">
              Disables &quot;Add to Cart&quot; immediately when marked Out of Stock
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 uppercase font-mono text-[10px]">
                <tr>
                  <th className="p-4">Tool</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Shared Price</th>
                  <th className="p-4">Personal Price</th>
                  <th className="p-4">Warranty</th>
                  <th className="p-4">Live Stock Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {products.map((p) => {
                  const inStock = p.is_in_stock !== false;
                  return (
                    <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="p-4 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <span>{p.icon || '⚡'}</span>
                        <span>{p.name}</span>
                      </td>
                      <td className="p-4 text-slate-600 dark:text-slate-400">{p.category_name}</td>
                      <td className="p-4 font-mono font-bold text-cyan-700 dark:text-cyan-400">৳{p.price_shared}</td>
                      <td className="p-4 font-mono font-bold text-slate-900 dark:text-white">৳{p.price_personal}</td>
                      <td className="p-4 text-slate-500 dark:text-slate-400 text-[11px]">{p.warranty}</td>
                      <td className="p-4">
                        <button
                          onClick={() => handleToggleStock(p.id)}
                          className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                            inStock
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                              : 'bg-rose-100 text-rose-800 border border-rose-300'
                          }`}
                        >
                          {inStock ? <FiToggleRight size={18} /> : <FiToggleLeft size={18} />}
                          <span>{inStock ? 'In Stock (Active)' : 'Out of Stock'}</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal: Set Credentials & Approve */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-cyan-400 rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  🔑 Approve Order & Deliver Login Credentials
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Order: {selectedOrder.id} • Customer: {selectedOrder.customer_name} ({selectedOrder.customer_email})
                </p>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="text-slate-400 hover:text-slate-700 dark:hover:text-white p-1"
              >
                <FiX size={18} />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                  Customer / Login ID *
                </label>
                <input
                  type="text"
                  value={credentialForm.login_id}
                  onChange={(e) => setCredentialForm({ ...credentialForm, login_id: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-mono focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                  Assigned Password / Access Token *
                </label>
                <input
                  type="text"
                  value={credentialForm.password}
                  onChange={(e) => setCredentialForm({ ...credentialForm, password: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-mono focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                  Direct Service Login URL
                </label>
                <input
                  type="url"
                  value={credentialForm.access_url}
                  onChange={(e) => setCredentialForm({ ...credentialForm, access_url: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-mono focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">
                  Customer Usage Instructions
                </label>
                <textarea
                  rows={2}
                  value={credentialForm.instructions}
                  onChange={(e) => setCredentialForm({ ...credentialForm, instructions: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => setSelectedOrder(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmApproval}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-black text-xs shadow-md shadow-cyan-600/20 transition-all"
              >
                Approve & Unlock for Customer →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
