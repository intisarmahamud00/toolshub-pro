import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { USD_TO_BDT_RATE } from './utils';

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      currency: 'BDT', // 'BDT' or 'USD'

      setCurrency: (currency) => set({ currency }),

      addItem: (product, variantType = 'Shared', quantity = 1) => {
        set((state) => {
          const selectedVariant = product.variants?.find((v) => v.type === variantType) || {
            type: variantType,
            price: variantType === 'Personal' ? product.price_personal : product.price_shared,
            label: variantType === 'Personal' ? 'Personal Account' : 'Shared Account',
          };

          const cartItemId = `${product.id}-${variantType}`;
          const existingItem = state.items.find((item) => item.cartItemId === cartItemId);

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.cartItemId === cartItemId
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
            };
          }

          const newItem = {
            ...product,
            cartItemId,
            selectedVariant: selectedVariant.type,
            variantLabel: selectedVariant.label,
            price: selectedVariant.price,
            quantity,
          };

          return { items: [...state.items, newItem] };
        });
      },

      removeItem: (cartItemId) => {
        set((state) => ({
          items: state.items.filter((item) => item.cartItemId !== cartItemId),
        }));
      },

      updateQuantity: (cartItemId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(cartItemId);
          return;
        }
        set((state) => ({
          items: state.items.map((item) =>
            item.cartItemId === cartItemId ? { ...item, quantity } : item
          ),
        }));
      },

      clearCart: () => set({ items: [] }),

      // Total in BDT
      getTotalBDT: () => {
        return get().items.reduce(
          (total, item) => total + (item.price || 0) * item.quantity,
          0
        );
      },

      // Formatted total respecting current currency
      getDisplayTotal: () => {
        const totalBDT = get().getTotalBDT();
        const curr = get().currency;
        if (curr === 'USD') {
          return `$${(totalBDT / USD_TO_BDT_RATE).toFixed(2)}`;
        }
        return `৳${Number(totalBDT).toLocaleString('bn-BD')}`;
      },

      getItemCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    {
      name: 'toolshub-saas-cart',
    }
  )
);

export default useCartStore;
