import { create } from 'zustand';

const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('quick_user') || 'null'),
  token: localStorage.getItem('quick_token') || null,
  isAuthenticated: !!localStorage.getItem('quick_token'),

  login: (token, user) => {
    localStorage.setItem('quick_token', token);
    localStorage.setItem('quick_user', JSON.stringify(user));
    set({ token, user, isAuthenticated: true });
  },

  logout: () => {
    localStorage.removeItem('quick_token');
    localStorage.removeItem('quick_user');
    set({ token: null, user: null, isAuthenticated: false });
  },

  updateUser: (user) => {
    localStorage.setItem('quick_user', JSON.stringify(user));
    set({ user });
  },
}));

export default useAuthStore;
