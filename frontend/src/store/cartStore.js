import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],        // { category, product, qty }
      weightsSource: null,

      // Used by Zap result — replaces entire cart
      setZapResult: ({ cart, blueprintId, weightsSource }) => {
        set({
          items: cart.map(r => ({
            category: r.category,
            product:  r.product,
            qty:      1,
          })),
          weightsSource,
        });
      },

      // Used by marketplace — add or increment qty
      addItem: (category, product) => {
        const { items } = get();
        const existing = items.find(i => i.product._id === product._id);
        if (existing) {
          set({ items: items.map(i => i.product._id === product._id ? { ...i, qty: i.qty + 1 } : i) });
        } else {
          set({ items: [...items, { category, product, qty: 1 }] });
        }
      },

      removeItem: (productId) => {
        set({ items: get().items.filter(i => i.product._id !== productId) });
      },

      updateQty: (productId, qty) => {
        if (qty < 1) {
          set({ items: get().items.filter(i => i.product._id !== productId) });
        } else {
          set({ items: get().items.map(i => i.product._id === productId ? { ...i, qty } : i) });
        }
      },

      clearCart: () => set({ items: [], weightsSource: null }),

      getTotal: () => get().items.reduce((sum, i) => sum + i.product.price * i.qty, 0),

      getItemCount: () => get().items.reduce((sum, i) => sum + i.qty, 0),
    }),
    { name: 'quick-cart' }
  )
);

export default useCartStore;
