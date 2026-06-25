const general = {
	id: "general",
	title: "General",
	type: "group",
	children: [
		{
			id: "mes-projets",
			title: "Mes projets",
			type: "item",
			url: "/projects",
		},
		{
			id: "dashboard",
			title: "Dashboard",
			type: "item",
			path: "dashboard",
		},
	],
};

const projet = {
	id: "projet",
	title: "Mon Projet",
	type: "group",
	children: [
		/* {
			id: "project-settings",
			title: "Projet Détails",
			type: "item",
			url: `/projects/${currentProjectId}`,
		}, */
		{
			id: "missions",
			title: "Missions",
			type: "item",
			path: "missions",
		},
		{
			id: "plans",
			title: "Plans",
			type: "item",
			path: "plans",
		},
		{
			id: "fichiers",
			title: "Fichiers",
			type: "item",
			path: "files",
		},
		{
			id: "planning",
			title: "Planning",
			type: "item",
			path: "planning",
		},
		{
			id: "formulaires",
			title: "Formulaires",
			type: "item",
			path: "forms",
		},
	],
};

export const navigationItems = [general, projet];
