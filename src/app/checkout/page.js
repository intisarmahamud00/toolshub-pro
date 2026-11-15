'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import useCartStore from '@/lib/cartStore';
import { formatPrice, PAYMENT_METHODS, USD_TO_BDT_RATE } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { FiCheck, FiShield, FiClock, FiZap, FiCopy } from 'react-icons/fi';

export default function CheckoutPage() {
  const router = useRouter();
  const { user } = useAuth();
  const items = useCartStore((state) => state.items);
  const getTotalBDT = useCartStore((state) => state.getTotalBDT);
  const getDisplayTotal = useCartStore((state) => state.getDisplayTotal);
  const clearCart = useCartStore((state) => state.clearCart);
  const currency = useCartStore((state) => state.currency);
  const setCurrency = useCartStore((state) => state.setCurrency);

  const totalBDT = getTotalBDT();
  const totalUSD = (totalBDT / USD_TO_BDT_RATE).toFixed(2);

  const [paymentMethod, setPaymentMethod] = useState(currency === 'USD' ? 'binance' : 'bkash');
  const [formData, setFormData] = useState({
    name: user?.user_metadata?.full_name || '',
    email: user?.email || '',
    whatsapp: '',
    transactionId: '',
    notes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Your cart is currently empty</h2>
        <Link href="/products" className="text-xs text-cyan-700 dark:text-cyan-400 font-semibold hover:underline">
          ← Browse Tools Catalog
        </Link>
      </div>
    );
  }

  const selectedMethodInfo = PAYMENT_METHODS[paymentMethod];

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
    if (!emailRegex.test(formData.email.trim())) {
      toast.error('Please enter a valid email address!');
      return;
    }

    if (!formData.name.trim() || !formData.whatsapp.trim()) {
      toast.error('Please enter your Name and WhatsApp number!');
      return;
    }

    if (!formData.transactionId.trim()) {
      toast.error('Please provide the Payment Transaction ID (TrxID)!');
      return;
    }

    setIsSubmitting(true);

    try {
      const orderId = `ORD-${Date.now().toString().slice(-6)}`;
      const newOrder = {
        id: orderId,
        customer_name: formData.name,
        customer_email: formData.email,
        customer_whatsapp: formData.whatsapp,
        items: items.map((i) => ({
          name: i.name,
          variant: i.selectedVariant,
          price: i.price,
          quantity: i.quantity,
          cartItemId: i.cartItemId
        })),
        total_bdt: totalBDT,
        total_usd: totalUSD,
        currency_used: currency,
        payment_method: paymentMethod,
        transaction_id: formData.transactionId,
        notes: formData.notes,
        status: 'Pending',
        created_at: new Date().toISOString(),
        credentials: null,
      };

      // 1. Save to Supabase (if configured)
      try {
        if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
          await supabase.from('orders').insert([newOrder]);
        }
      } catch (err) {
        console.warn('Supabase not configured, saving locally', err);
      }

      // Local storage persistence
      const existing = JSON.parse(localStorage.getItem('toolshub_orders') || '[]');
      existing.unshift(newOrder);
      localStorage.setItem('toolshub_orders', JSON.stringify(existing));

      // Bind customer session to the email used
      if (!user) {
        localStorage.setItem('toolshub_current_user', JSON.stringify({
          name: formData.name,
          email: formData.email.trim().toLowerCase(),
          phone: formData.whatsapp
        }));
      }

      // 2. Trigger Webhook
      try {
        await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newOrder),
        }).catch(() => {});
      } catch (_) {}

      toast.success('Order submitted! Redirecting to Client Area...', { duration: 3500 });
      clearCart();
      router.push('/orders?new=' + orderId);
    } catch (error) {
      toast.error('Failed to submit order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">📦 Secure Checkout & Payment</h1>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
          Pay easily via bKash, Nagad, Rocket, or Binance Pay (USDT) and submit your TrxID.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Customer Info & Payment Channel */}
        <div className="lg:col-span-7 space-y-6">
          {/* Details Card */}
          <div className="rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-cyan-600 text-white flex items-center justify-center text-xs font-black">1</span>
              <span>Customer & Activation Information</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">Email (Where access will be sent) *</label>
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-slate-700 dark:text-slate-300 font-bold mb-1">WhatsApp Number (For instant delivery alerts) *</label>
                <input
                  type="tel"
                  required
                  placeholder="01XXXXXXXXX / +880..."
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>
          </div>

          {/* Payment Method Card */}
          <div className="rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-cyan-600 text-white flex items-center justify-center text-xs font-black">2</span>
              <span>Select Payment Channel</span>
            </h2>

            {/* Channels Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {Object.entries(PAYMENT_METHODS).map(([key, val]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setPaymentMethod(key);
                    if (val.currency === 'USD') setCurrency('USD');
                  }}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    paymentMethod === key
                      ? 'bg-cyan-50/70 dark:bg-slate-800/90 border-cyan-500 shadow-sm'
                      : 'bg-white dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-slate-900 dark:text-white">{val.name}</span>
                    <span className="text-[10px] font-mono text-cyan-700 dark:text-cyan-400 font-bold">{val.badge}</span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 font-mono truncate">{val.number}</p>
                </button>
              ))}
            </div>

            {/* Instructions Box */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-cyan-200 dark:border-cyan-500/30 text-xs space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-cyan-800 dark:text-cyan-300">Account Number / Pay ID:</span>
                <button
                  type="button"
                  onClick={() => handleCopy(selectedMethodInfo.number)}
                  className="flex items-center gap-1 text-[11px] text-cyan-700 dark:text-cyan-400 hover:underline font-mono font-bold"
                >
                  <FiCopy size={12} />
                  <span>Copy</span>
                </button>
              </div>

              <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-sm font-bold text-slate-900 dark:text-white text-center tracking-wider select-all shadow-inner">
                {selectedMethodInfo.number}
              </div>

              <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedMethodInfo.instructions}
              </p>

              {/* TrxID Input */}
              <div className="pt-2">
                <label className="block text-slate-800 dark:text-slate-200 font-bold mb-1">
                  Transaction ID (TrxID) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. BKL9X8Z7 or Binance Order ID"
                  value={formData.transactionId}
                  onChange={(e) => setFormData({ ...formData, transactionId: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-cyan-400 text-slate-900 dark:text-white font-mono uppercase placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Summary */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 p-6 sticky top-24 shadow-sm space-y-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200 pb-2 border-b border-slate-100 dark:border-slate-800">
              Order Summary ({items.length})
            </h3>

            <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.cartItemId} className="flex items-center justify-between text-xs py-1.5 border-b border-slate-100 dark:border-slate-800/50">
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">{item.name}</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">
                      {item.selectedVariant === 'Personal' ? 'Personal Email' : 'Shared Account'} (×{item.quantity})
                    </p>
                  </div>
                  <span className="font-mono font-bold text-cyan-700 dark:text-cyan-400">
                    {formatPrice(item.price * item.quantity, currency)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Currency</span>
                <span className="font-bold text-slate-900 dark:text-white">{currency}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Digital Delivery</span>
                <span className="text-emerald-700 dark:text-emerald-400 font-bold">Free ($0.00 / ৳0)</span>
              </div>
              <div className="flex justify-between items-baseline pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="font-bold text-slate-900 dark:text-white text-sm">Total Due</span>
                <span className="font-mono font-black text-2xl text-cyan-700 dark:text-cyan-400">
                  {getDisplayTotal()}
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 px-4 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-black text-sm shadow-md shadow-cyan-600/20 transition-all disabled:opacity-50"
            >
              {isSubmitting ? 'Submitting Order...' : 'Confirm Order & Submit TrxID'}
            </button>

            <div className="space-y-2 text-[11px] text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800/80">
              <div className="flex items-center gap-1.5">
                <FiClock className="text-cyan-600" />
                <span>Credentials unlock in Client Area in 1–30 minutes</span>
              </div>
              <div className="flex items-center gap-1.5">
                <FiShield className="text-emerald-600" />
                <span>7 to 30 days replacement warranty coverage</span>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
