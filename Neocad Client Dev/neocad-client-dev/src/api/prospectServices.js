import API from "./APIClient";

// fetch request to the API
export async function getAllProspects() {
    const { data } = await API.get('prospects/')
    return data;
}

// create a new prospect in the api
export async function createProspect(prospectInfos) {
    const { data } = await API.post('prospects/', prospectInfos)
    return data
}