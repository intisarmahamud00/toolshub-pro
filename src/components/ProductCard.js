'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiShoppingCart, FiStar, FiZap, FiShield, FiClock, FiCheck } from 'react-icons/fi';
import useCartStore from '@/lib/cartStore';
import { formatPrice } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function ProductCard({ product, variantType = 'Shared' }) {
  const isPersonal = variantType === 'Personal';
  const addItem = useCartStore((state) => state.addItem);
  const currency = useCartStore((state) => state.currency);

  const currentPrice = isPersonal ? product.price_personal : product.price_shared;
  const isOutOfStock = product.is_in_stock === false;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) return;

    addItem(product, isPersonal ? 'Personal' : 'Shared', 1);
    toast.success(`${product.name} (${isPersonal ? 'Private Account' : 'Shared Seat'}) added to cart!`);
  };

  return (
    <div className={`bg-white dark:bg-slate-900 rounded-2xl border transition-all duration-300 flex flex-col justify-between overflow-hidden group shadow-sm hover:shadow-xl ${
      isPersonal
        ? 'border-indigo-200 dark:border-indigo-900/60 hover:border-indigo-400 hover:shadow-indigo-500/10'
        : 'border-cyan-200 dark:border-cyan-900/60 hover:border-cyan-400 hover:shadow-cyan-500/10'
    }`}>
      <div className="p-5">
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className={`text-[10px] font-mono font-black uppercase px-2.5 py-0.5 rounded-full border flex items-center gap-1 ${
            isPersonal
              ? 'bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800'
              : 'bg-cyan-50 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800'
          }`}>
            <span>{isPersonal ? '🛡️ Private (Own Email)' : '⚡ Shared Seat'}</span>
          </span>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-amber-500 flex items-center gap-1 border border-slate-200 dark:border-slate-700/60">
            <FiStar className="fill-amber-400 text-amber-400" size={11} /> {product.rating} ({product.reviews})
          </span>
        </div>

        {/* Title & Tagline */}
        <Link href={`/products/${product.id}`} className="block">
          <div className="flex items-start gap-3 my-2">
            <span className={`text-3xl p-2.5 rounded-2xl border flex-shrink-0 group-hover:scale-105 transition-transform ${
              isPersonal
                ? 'bg-indigo-50/60 dark:bg-slate-800 border-indigo-100 dark:border-slate-700/50'
                : 'bg-cyan-50/60 dark:bg-slate-800 border-cyan-100 dark:border-slate-700/50'
            }`}>
              {product.icon || '⚡'}
            </span>
            <div>
              <h3 className="font-black text-slate-900 dark:text-white text-base leading-tight group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                {product.name}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                {product.tagline || product.description}
              </p>
            </div>
          </div>
        </Link>

        {/* Features Highlights */}
        <div className={`mt-4 p-3 rounded-xl border space-y-1.5 text-[11px] ${
          isPersonal
            ? 'bg-indigo-50/40 dark:bg-indigo-950/20 border-indigo-100 dark:border-indigo-900/40'
            : 'bg-cyan-50/40 dark:bg-cyan-950/20 border-cyan-100 dark:border-cyan-900/40'
        }`}>
          {isPersonal ? (
            <>
              <p className="text-indigo-900 dark:text-indigo-300 font-bold flex items-center gap-1.5">
                <FiCheck className="text-emerald-600 flex-shrink-0" size={13} />
                <span>100% Private (Invited to your personal email)</span>
              </p>
              <p className="text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                <FiCheck className="text-emerald-600 flex-shrink-0" size={13} />
                <span>Zero shared history, chats or API prompts</span>
              </p>
              <p className="text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                <FiShield className="text-indigo-600 flex-shrink-0" size={13} />
                <span>{product.warranty}</span>
              </p>
            </>
          ) : (
            <>
              <p className="text-cyan-900 dark:text-cyan-300 font-bold flex items-center gap-1.5">
                <FiCheck className="text-emerald-600 flex-shrink-0" size={13} />
                <span>Instant 1–30 Min Credentials in Client Area</span>
              </p>
              <p className="text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                <FiCheck className="text-emerald-600 flex-shrink-0" size={13} />
                <span>Budget-friendly rate for students & freelancers</span>
              </p>
              <p className="text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                <FiShield className="text-cyan-600 flex-shrink-0" size={13} />
                <span>{product.warranty}</span>
              </p>
            </>
          )}
        </div>
      </div>

      {/* Footer Pricing & CTA */}
      <div className="p-5 pt-3 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-baseline justify-between mb-3">
          <div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-mono font-bold">
              {isPersonal ? 'Private Price:' : 'Shared Price:'}
            </div>
            <div className="text-xl font-black text-slate-900 dark:text-white font-mono">
              {formatPrice(currentPrice, currency)}
            </div>
          </div>

          <div className="text-right">
            {isOutOfStock ? (
              <span className="text-[11px] px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800/50 font-bold">
                Out of Stock
              </span>
            ) : (
              <span className="text-[11px] text-emerald-700 dark:text-emerald-400 flex items-center gap-1 font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                In Stock (Live)
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Link
            href={`/products/${product.id}`}
            className="text-center py-2 px-3 text-xs font-bold rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-colors"
          >
            Details
          </Link>

          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-bold rounded-xl transition-all ${
              isOutOfStock
                ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                : isPersonal
                  ? 'bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white shadow-md shadow-indigo-600/20'
                  : 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-md shadow-cyan-600/20'
            }`}
          >
            <FiShoppingCart size={14} />
            <span>{isOutOfStock ? 'Sold Out' : isPersonal ? '+ Add Private' : '+ Add Shared'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
