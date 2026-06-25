import API from "./APIClient";

export async function getAllPhases() {
	const { data } = await API.get("/phases");
	return data;
}
