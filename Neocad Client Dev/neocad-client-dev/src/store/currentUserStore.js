import { create } from "zustand";
import { getAccessToken } from "../api/accessToken";

export const useCurrentUserState = create((set) => ({
	isLoggedIn: Boolean(getAccessToken()) || Boolean(localStorage.getItem("user_id")) || false,
	currentUser: null,
	setLoggedIn: () => set((state) => ({ ...state, isLoggedIn: true })),
	setLoggedOut: () => set((state) => ({ ...state, isLoggedIn: false, currentUser: null })),
	setCurrentUser: (user) => set((state) => ({ ...state, currentUser: user })),
}));
