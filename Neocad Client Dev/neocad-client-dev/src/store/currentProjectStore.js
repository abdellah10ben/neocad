import { create } from "zustand";

export const useCurrentProjectState = create((set) => ({
	currentProject: JSON.parse(localStorage.getItem("currentProject")) || null,
	setCurrentProject: (project) =>
		set((state) => {
			// set the current project in the local storage
			localStorage.setItem("currentProject", JSON.stringify(project));
			return { ...state, currentProject: project };
		}),
	resetCurrentProject: () => set((state) => ({ currentProject: null })),
}));
