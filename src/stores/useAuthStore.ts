import { create } from "zustand";
import { persist, devtools } from "zustand/middleware";
import type { User } from "../lib/schemas";

interface UserState {
  user: User | null;
  setUser: (user: User | null) => void;
  clearUser: () => void;
}

export const useAuthStore = create<UserState>()(
  devtools(
    persist(
      (set) => ({
        user: null,
        setUser: (user) => set({ user }),
        clearUser: () => set({ user: null }),
      }),
      {
        name: "user-store", // key in localStorage
      },
    ),
    { name: "user-store-devtools" },
  ),
);
