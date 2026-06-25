import API from "./APIClient";

export async function createTask(taskProps) {
  const { data } = await API.post("/tasks", taskProps);
  return data;
}

export async function getTasksOfOneMission(missionId) {
  const { data } = await API.get(`/tasks?mission_id=${missionId}`);
  return data;
}

export async function getUserTasks(userId, project_id) {
  const query = `?project_id=${project_id}`;
  const { data } = await API.get(`/users/${userId}/tasks${query}`);
  return data;
}

export async function getAllCategoriesTasks(projectId) {
  const { data } = await API.get(`/tasks/categories?project_id=${projectId}`);
  return data;
}

export async function updateOneTask(taskProps, taskId) {
  const { data } = await API.patch(`/tasks/${taskId}`, taskProps);
  return data;
}

// post request for a new task category in a project
export async function createTaskCategory(categoryProps) {
  const { data } = await API.post("/tasks/categories", categoryProps);
  return data;
}

export async function addRelatedTask(relatedTaskId, taskId) {
  const { data } = await API.post(`/tasks/${taskId}/related`, {
    relatedTaskId: relatedTaskId,
  });
  return data;
}

export async function getTaskData(taskId) {
  const { data } = await API.get(`/tasks/${taskId}`);
  return data;
}

export async function addOneAssignedUser(taskId, usersId) {
  const { data } = await API.post(`/tasks/${taskId}/users`, { users: usersId });
  return data;
}

export async function addOneAssignedCompany(taskId, companiesId) {
  const { data } = await API.post(`/tasks/${taskId}/companies`, {
    companies: companiesId,
  });
  return data;
}

export async function getAllFormInstances(taskId) {
  const { data } = await API.get(`/tasks/${taskId}/instances`);
  return data;
}
