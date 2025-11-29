import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Address {
  street?: string;
  number?: number;
  city?: string;
  state?: string;
  zipcode?: string;
}

interface User {
  id: string;
  name: string;
  email: string;
  role?: string;
  address?: Address;
  profileCompleted?: boolean;
}

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  login: (payload: {
    user: User;
    accessToken: string;
    refreshToken: string;
  }) => void;
  updateUser: (user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      refreshToken: null,

      login: ({ user, accessToken, refreshToken }) => {
        set({
          user,
          accessToken,
          refreshToken,
        });
      },
      updateUser: (user) => set({ user }),
      logout: () => {
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
        });
      },
    }),
    {
      name: "pawfriends-auth-storage",
    }
  )
);
