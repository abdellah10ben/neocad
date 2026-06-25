import API from "./APIClient";

// TODO adapt to future api


// fetch request to the API
export async function getAllAdminUsers() {
    const { data } = await API.get('admin/users/')
    return data;
}

// create a new prospect in the api
export async function createAdminUser(newAdminInfos) {
    const { data } = await API.post('admin/users', newAdminInfos)
    return data
}