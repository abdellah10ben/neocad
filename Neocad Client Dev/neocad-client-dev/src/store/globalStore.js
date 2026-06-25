import { create } from "zustand";

export const useGlobalStore = create((set) => ({
	isSidebarOpen: true,
	toggleSidebar: () => set((state) => ({ ...state, isSidebarOpen: !state.isSidebarOpen })),
}));
