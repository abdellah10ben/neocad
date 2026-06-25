import API from "./APIClient";

// new mission post request to the api
export async function createMission(missionProps) {
  const { data } = await API.post("/missions/", missionProps);
  return data;
}

// missions get request to the api, get all for a project if high role, get only missions assigned to one user if low role
export async function getMissions(projectId, role, userId) {
  if (role <= 2) {
    const { data } = await API.get(`/missions?project_id=${projectId}`);
    return data;
  } else {
    const { data } = await API.get(`/users/${userId}/missions`);
    return data;
  }
}

export async function getMissionData(missionId) {
  const { data } = await API.get(`/missions/${missionId}`);
  return data;
}

// get request all priorities
export async function getAllPriorities() {
  const { data } = await API.get("/priorities/");
  return data;
}

// get request of all mission categories for a project
export async function getAllMissionCategories(projectId) {
  const { data } = await API.get(
    `/missions/categories?project_id=${projectId}`
  );
  return data;
}

// post request for a new mission category in a project
export async function createMissionCategory(categoryProps) {
  const { data } = await API.post("/missions/categories", categoryProps);
  return data;
}

// add a company to the mission
export async function addCompaniesToMission(missionId, companies) {
  const { data } = await API.post(
    `/missions/${missionId}/companies`,
    companies
  );
  return data;
}

// add a user to the mission
export async function addUsersToMission(missionId, users) {
  const { data } = await API.post(`/missions/${missionId}/users`, users);
  return data;
}

// update data of one mission
export async function updateOneMission(missionProps, missionId) {
  const { data } = await API.patch(`/missions/${missionId}`, missionProps);
  return data;
}
