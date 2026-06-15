import { create } from 'zustand';

const useToastStore = create((set) => ({
  toast: null,
  showToast: (message, duration = 2000) => {
    set({ toast: message });
    setTimeout(() => {
      set((state) => (state.toast === message ? { toast: null } : state));
    }, duration);
  },
}));

export default useToastStore;
