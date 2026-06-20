import { create } from "zustand";

interface AuthState {
  isAdmin: boolean;
  login: (pin: string) => boolean;
  logout: () => void;
}

export const useAuth = create<AuthState>((set) => ({
  isAdmin: false,
  login: (pin: string) => {
    // Simple PIN check for admin
    if (pin === "1776") {
      set({ isAdmin: true });
      return true;
    }
    return false;
  },
  logout: () => set({ isAdmin: false }),
}));
