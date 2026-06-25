import API from "./APIClient";

export async function createProject(projectProps) {
	const { data } = await API.post("/projects/", projectProps);
	return data;
}

export async function getUserProjects(userId) {
	const { data } = await API.get(`/users/${userId}/projects`);
	return data;
}

export async function getOneProject(projectId, withQuery) {
	let query = "";
	if (withQuery) {
		const filter = withQuery.join(",");
		query = `?with_data=${filter}`;
	}
	const { data } = await API.get(`/projects/${projectId}${query}`);
	return data;
}

export async function updateOneProject(projectProps, projectId) {
	const { data } = await API.patch(`/projects/${projectId}`, projectProps);
	return data;
}

export async function addOneExistingCompanyToProject(companyId, projectId) {
	const { data } = await API.post(`/projects/${projectId}/companies`, { companies: [companyId] });
	return data;
}

export async function addOneExistingUserToProject(userId, projectId) {
	const { data } = await API.post(`/projects/${projectId}/users`, { users: [userId] });
	return data;
}

export async function getAllLevelsOfProject(projectId) {
	const { data } = await API.get(`/projects/${projectId}/levels`);
	return data;
}

export async function getAllZonesOfLevelOfProject(projectId, levelId) {
	const query = `?level_id=${levelId}`;
	const { data } = await API.get(`/projects/${projectId}/zones${query}`);
	return data;
}

export async function getAllProjectLots(projectId) {
	const { data } = await API.get(`/projects/${projectId}/lots`);
	return data;
}

export async function getAllProjectEmitters(projectId) {
	const { data } = await API.get(`/projects/${projectId}/emitters`);
	return data;
}
