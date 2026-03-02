import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('hooklab_user') || 'null'),
  token: localStorage.getItem('hooklab_token') || null,

  login: (user, token) => {
    localStorage.setItem('hooklab_user', JSON.stringify(user));
    localStorage.setItem('hooklab_token', token);
    set({ user, token });
  },

  logout: () => {
    localStorage.removeItem('hooklab_user');
    localStorage.removeItem('hooklab_token');
    set({ user: null, token: null });
  },

  updateUser: (updates) =>
    set((state) => {
      const updated = { ...state.user, ...updates };
      localStorage.setItem('hooklab_user', JSON.stringify(updated));
      return { user: updated };
    }),
}));
