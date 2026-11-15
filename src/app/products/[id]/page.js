'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { DEMO_PRODUCTS, formatPrice } from '@/lib/utils';
import useCartStore from '@/lib/cartStore';
import { FiShoppingCart, FiStar, FiShield, FiClock, FiCheck, FiZap, FiArrowLeft, FiAlertCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);
  const currency = useCartStore((state) => state.currency);

  const product = DEMO_PRODUCTS.find((p) => p.id === id);
  const [selectedVariant, setSelectedVariant] = useState('Shared');
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">Tool Not Found</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">The requested tool subscription may have been updated or moved.</p>
        <Link
          href="/products"
          className="inline-block mt-6 px-5 py-2.5 rounded-xl bg-cyan-600 text-white font-bold text-xs"
        >
          ← Return to All Tools
        </Link>
      </div>
    );
  }

  const currentPrice = selectedVariant === 'Personal' ? product.price_personal : product.price_shared;
  const isOutOfStock = product.is_in_stock === false;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addItem(product, selectedVariant, quantity);
    toast.success(`${product.name} (${selectedVariant}) added to cart!`);
  };

  const handleBuyNow = () => {
    if (isOutOfStock) return;
    addItem(product, selectedVariant, quantity);
    router.push('/checkout');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-8">
        <Link href="/" className="hover:text-cyan-600">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-cyan-600">Tools</Link>
        <span>/</span>
        <span className="text-slate-900 dark:text-slate-200 font-bold">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Icon & Guarantees */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 flex flex-col items-center justify-center text-center shadow-sm">
            <div className="w-24 h-24 rounded-3xl bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200 dark:border-cyan-500/40 flex items-center justify-center text-6xl shadow-inner mb-5">
              {product.icon || '⚡'}
            </div>
            <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-800/50">
              {product.category_name}
            </span>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white mt-3">{product.name}</h1>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-sm leading-relaxed">{product.tagline}</p>

            <div className="flex items-center gap-1.5 mt-4 text-xs font-bold text-amber-600 dark:text-amber-400">
              <FiStar className="fill-amber-400" />
              <span>{product.rating}</span>
              <span className="text-slate-500 dark:text-slate-500 font-normal">({product.reviews} Verified Customer Reviews)</span>
            </div>
          </div>

          {/* Guarantees */}
          <div className="rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 p-5 space-y-3.5 text-xs shadow-sm">
            <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/40 flex items-center justify-center text-emerald-700 dark:text-emerald-400 flex-shrink-0">
                <FiShield size={16} />
              </div>
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Warranty & Replacement</p>
                <p className="text-slate-500 dark:text-slate-400 text-[11px]">{product.warranty}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
              <div className="w-8 h-8 rounded-lg bg-cyan-50 dark:bg-cyan-950/60 border border-cyan-200 dark:border-cyan-800/40 flex items-center justify-center text-cyan-700 dark:text-cyan-400 flex-shrink-0">
                <FiClock size={16} />
              </div>
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Delivery Turnaround</p>
                <p className="text-slate-500 dark:text-slate-400 text-[11px]">{product.delivery_time} (Direct in Client Area)</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
              <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/40 flex items-center justify-center text-blue-700 dark:text-blue-400 flex-shrink-0">
                <FiZap size={16} />
              </div>
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Instant Credentials Reveal</p>
                <p className="text-slate-500 dark:text-slate-400 text-[11px]">{product.delivery_time} login ID, password, and instructions unlock</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Pricing & Variation Selection */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-3xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-400">
                Select Account Variation:
              </span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 border border-emerald-300">
                {product.is_in_stock ? 'In Stock (Live)' : 'Out of Stock'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {product.variants?.map((v) => (
                <button
                  key={v.type}
                  type="button"
                  onClick={() => setSelectedVariant(v.type)}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    selectedVariant === v.type
                      ? 'bg-cyan-50/70 dark:bg-slate-800/90 border-cyan-500 shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">{v.label}</span>
                    <span className="text-xs font-mono font-black text-cyan-700 dark:text-cyan-400">
                      {formatPrice(v.price, currency)}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">{v.access}</p>
                </button>
              ))}
            </div>

            {/* Price Box */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/80 flex items-center justify-between mb-6">
              <div>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold">Selected Plan Price:</span>
                <div className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                  {formatPrice(currentPrice, currency)}
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-400 line-through">
                  {formatPrice(product.original_price, currency)}
                </span>
                <span className="ml-2 text-xs font-bold text-emerald-800 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 rounded border border-emerald-300">
                  Discounted
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className="w-full py-3.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold text-xs sm:text-sm border border-slate-200 dark:border-slate-700 transition-all flex items-center justify-center gap-2"
              >
                <FiShoppingCart size={16} />
                <span>Add to Cart</span>
              </button>

              <button
                onClick={handleBuyNow}
                disabled={isOutOfStock}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-black text-xs sm:text-sm shadow-md shadow-cyan-600/20 transition-all flex items-center justify-center gap-2"
              >
                <FiZap size={16} />
                <span>Instant Checkout</span>
              </button>
            </div>
          </div>

          {/* Description & Features */}
          <div className="rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 p-6 space-y-4 shadow-sm">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Tool Overview & Specifications
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {product.description}
            </p>

            <div className="pt-2">
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-2.5">Included Features:</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 dark:text-slate-300">
                {product.features?.map((f, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <FiCheck className="text-cyan-600 flex-shrink-0" size={14} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
