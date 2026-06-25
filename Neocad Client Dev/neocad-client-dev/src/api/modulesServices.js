import API from "./APIClient";

export async function getAllModules() {
	const { data } = await API.get("modules/");
	return data;
}
