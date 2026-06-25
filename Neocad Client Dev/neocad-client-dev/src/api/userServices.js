import { setAccessToken } from "./accessToken";
import API from "./APIClient";

// check if the params id correspond to the localstorage id, clear the data if not corresponding
export async function isCurrentUser(id) {
	const user_id = localStorage.getItem("user_id");

	if (user_id === id) {
		return true;
	} else {
		const { data } = await API.post(`/auth/logout`, { user: user_id });

		if (data.success) {
			//localStorage.removeItem("tokens");
			localStorage.removeItem("user_id");
			return false;
		}
	}
}

//request for user information to the right api depending on if it's a neocad team or not, return user infos
export async function getUser(id, isAdmin = false, withQuery) {
	let url = "";
	if (isAdmin) {
		url = "admin/";
	}
	let query = "";
	if (withQuery) {
		const filter = withQuery.join(",");
		query = `?with_data=${filter}`;
	}
	const { data } = await API.get(`${url}users/${id}${query}`);
	return data;
}

//update user's data in api
export async function updateUser(id, userProps, isAdmin) {
	//add url depending on if it's a neocad user
	let url = "";
	if (isAdmin) {
		url = "admin/";
	}
	const { data } = await API.patch(`${url}users/${id}`, userProps);
	return data;
}

// retrieve all users in database with data
export async function getAllUsers() {
	//get token from local storage
	const { data } = await API.get("users");
	return data;
}

// retrieve user roles available from api
export async function getAllUserRoles() {
	const { data } = await API.get("users/roles");
	return data;
}

// check in database if it's the user's first connection
export async function isFirstConnection(id) {
	const { data } = await API.get(`auth/last-authenticate/${id}`);
	return data;
}

// update the user's password while first connection
export async function updatePasswordFirstConnection(id, password) {
	const { data } = await API.patch(`auth/first-password/${id}`, password);
	//localStorage.setItem("tokens", JSON.stringify({ access_token: data.access_token, refreshToken: data.refreshToken }));
	localStorage.setItem("user_id", data.user);
	setAccessToken(data.access_token);
	return data;
}

// create a new user in api
export async function addNewUser(userProps) {
	//get token
	const { data } = await API.post("auth/register", userProps);
	return data;
}

// upload user with csv
export async function uploadUsersWithCSV(fileData) {
	const { data } = await API.post(`/users/upload`, fileData, {
		headers: {
			"Content-Type": "multipart/form-data",
		},
	});
	return data;
}
