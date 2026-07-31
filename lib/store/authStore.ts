import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserProfile = {
  name: string;
  phone?: string;
  email?: string;
  avatar?: string;
  isLoggedIn: boolean;
};

type AuthStore = {
  user: UserProfile | null;
  isAuthModalOpen: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  loginWithPhone: (phone: string) => void;
  loginWithEmail: (email: string, name?: string) => void;
  loginWithGoogle: () => void;
  logout: () => void;
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthModalOpen: false,
      openAuthModal: () => set({ isAuthModalOpen: true }),
      closeAuthModal: () => set({ isAuthModalOpen: false }),

      loginWithPhone: (phone) =>
        set({
          user: {
            name: 'Priya Sharma',
            phone: phone.startsWith('+91') ? phone : `+91 ${phone}`,
            email: 'priya.sharma@example.com',
            isLoggedIn: true,
          },
          isAuthModalOpen: false,
        }),

      loginWithEmail: (email, name) =>
        set({
          user: {
            name: name || email.split('@')[0],
            email,
            phone: '+91 98765 43210',
            isLoggedIn: true,
          },
          isAuthModalOpen: false,
        }),

      loginWithGoogle: () =>
        set({
          user: {
            name: 'Priya Sharma',
            email: 'priya.sharma@gmail.com',
            phone: '+91 98765 43210',
            avatar: 'https://lh3.googleusercontent.com/a/default-user',
            isLoggedIn: true,
          },
          isAuthModalOpen: false,
        }),

      logout: () => set({ user: null, isAuthModalOpen: false }),
    }),
    {
      name: 'kashish-user-auth',
      partialize: (state) => ({ user: state.user }),
    }
  )
);
