'use client';

import Link from 'next/link';
import CartItem from '@/components/CartItem';
import useCartStore from '@/lib/cartStore';
import { formatPrice } from '@/lib/utils';
import { FiShoppingBag, FiArrowLeft, FiShield, FiZap } from 'react-icons/fi';

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const getTotalBDT = useCartStore((state) => state.getTotalBDT);
  const getDisplayTotal = useCartStore((state) => state.getDisplayTotal);
  const clearCart = useCartStore((state) => state.clearCart);
  const currency = useCartStore((state) => state.currency);

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <div className="w-16 h-16 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-3xl mx-auto mb-4 text-cyan-600 shadow-sm">
          🛒
        </div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Your Shopping Cart is Empty</h1>
        <p className="text-xs text-slate-600 dark:text-slate-400 mb-6 max-w-sm mx-auto">
          You haven’t added any AI or digital tools yet. Explore our catalog of affordable tools.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white px-6 py-3 rounded-xl font-bold text-xs shadow-md shadow-cyan-600/20 transition-all"
        >
          <FiShoppingBag size={16} />
          <span>Explore Tools Catalog</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-8 border-b border-slate-200 dark:border-slate-900 pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">🛒 Review Your Tools</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{items.length} item(s) in your cart</p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs text-rose-600 hover:text-rose-700 font-bold"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-3.5">
          {items.map((item) => (
            <CartItem key={item.cartItemId} item={item} />
          ))}

          {/* Delivery commitment reminder */}
          <div className="p-4 rounded-2xl bg-cyan-50 dark:bg-cyan-950/30 border border-cyan-200 dark:border-cyan-800/40 text-cyan-800 dark:text-cyan-300 flex items-center gap-3 text-xs mt-6 shadow-sm">
            <FiZap className="text-cyan-600 flex-shrink-0" size={18} />
            <span>
              <strong>1–30 Minute Turnaround:</strong> Once payment verification is confirmed, your login credentials will instantly unlock in your Client Area.
            </span>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sticky top-24 shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200 mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
              Order Summary
            </h2>

            <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300 mb-6">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono font-bold text-slate-900 dark:text-white">{getDisplayTotal()}</span>
              </div>
              <div className="flex justify-between">
                <span>Instant Digital Delivery</span>
                <span className="text-emerald-700 dark:text-emerald-400 font-bold">Free ($0.00 / ৳0)</span>
              </div>
              <div className="flex justify-between">
                <span>Currency</span>
                <span className="font-bold text-cyan-700 dark:text-cyan-400">{currency}</span>
              </div>
            </div>

            <div className="border-t border-slate-100 dark:border-slate-800 pt-4 mb-6">
              <div className="flex justify-between items-baseline">
                <span className="font-bold text-slate-900 dark:text-white text-sm">Total Due</span>
                <span className="font-mono font-black text-2xl text-cyan-700 dark:text-cyan-400">
                  {getDisplayTotal()}
                </span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="block w-full text-center bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-black py-3.5 px-4 rounded-xl text-xs sm:text-sm shadow-md shadow-cyan-600/20 transition-all mb-3"
            >
              Proceed to Checkout →
            </Link>

            <Link
              href="/products"
              className="flex items-center justify-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <FiArrowLeft size={13} />
              <span>Continue Shopping</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
