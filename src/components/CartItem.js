'use client';

import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import useCartStore from '@/lib/cartStore';
import { formatPrice } from '@/lib/utils';

export default function CartItem({ item }) {
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const currency = useCartStore((state) => state.currency);

  return (
    <div className="flex items-center gap-4 bg-white dark:bg-slate-900/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-cyan-300 dark:hover:border-slate-700 transition-all shadow-sm">
      <div className="w-14 h-14 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/60 flex items-center justify-center text-3xl flex-shrink-0">
        {item.icon || '⚡'}
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-slate-900 dark:text-white text-sm truncate">
          {item.name}
        </h3>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-50 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-800/40 font-mono font-semibold">
            {item.selectedVariant === 'Personal' ? 'Personal Email' : 'Shared Account'}
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-mono font-bold">
            {formatPrice(item.price, currency)}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-950 px-2 py-1 rounded-xl border border-slate-200 dark:border-slate-800">
        <button
          onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
          className="p-1 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded transition-colors"
          title="Decrease"
        >
          <FiMinus size={12} />
        </button>
        <span className="w-5 text-center text-xs font-bold text-slate-900 dark:text-white font-mono">{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
          className="p-1 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded transition-colors"
          title="Increase"
        >
          <FiPlus size={12} />
        </button>
      </div>

      <div className="text-right flex-shrink-0 pl-2">
        <p className="font-mono font-black text-slate-900 dark:text-white text-sm">
          {formatPrice(item.price * item.quantity, currency)}
        </p>
        <button
          onClick={() => removeItem(item.cartItemId)}
          className="text-rose-600 dark:text-rose-400 hover:text-rose-700 p-1 mt-1 transition-colors"
          title="Remove"
        >
          <FiTrash2 size={14} />
        </button>
      </div>
    </div>
  );
}
