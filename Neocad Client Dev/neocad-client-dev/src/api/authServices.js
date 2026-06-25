import { setAccessToken } from "./accessToken";
import API from "./APIClient";

//request for login to the api return success, token and user infos
export async function loginUser(userProps, isAdmin) {
	let url = "";
	if (isAdmin) {
		url = "admin/";
	}
	const { data } = await API.post(`/auth/${url}login`, userProps);

	/* localStorage.setItem(
		"tokens",
		JSON.stringify({ access_token: data.results.access_token, refreshToken: data.results.refreshToken })
	); */
	localStorage.setItem("user_id", data.results._id);

	setAccessToken(data.results.access_token);

	return data;
}

// request for login out the user
export async function logoutUser(userId) {
	const { data } = await API.post(`/auth/logout`, { user: userId });

	if (data.success) {
		//localStorage.removeItem("tokens");
		localStorage.removeItem("user_id");
		localStorage.removeItem("currentProject");
	}

	return data;
}
