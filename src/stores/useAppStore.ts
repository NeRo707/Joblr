import { create } from "zustand";

// Example app-wide store using Zustand
interface AppState {
  // UI state
  sidebarOpen: boolean;
  theme: "light" | "dark";

  // Actions
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setTheme: (theme: "light" | "dark") => void;
}

export const useAppStore = create<AppState>((set) => ({
  // Initial state
  sidebarOpen: false,
  theme: "light",

  // Actions
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setTheme: (theme) => set({ theme }),
}));
