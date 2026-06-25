import axios from "axios";
import semaphore from "semaphore";
import { getAccessToken, setAccessToken } from "./accessToken";
import jwtDecode from "jwt-decode";

const instance = axios.create({
	baseURL: "http://localhost:4000/api",
	headers: {
		"Content-Type": "application/json",
	},
	withCredentials: true,
});

const sem = semaphore(1);

function checkTokenExpired(token) {
	if (!token) {
		return false;
	}
	const { exp } = jwtDecode(token);
	if (Date.now() >= exp * 1000) {
		return false;
	} else {
		return true;
	}
}

// Intercept request
instance.interceptors.request.use(
	async (config) => {
		return new Promise((resolve, reject) => {
			sem.take(async () => {
				try {
					const accessToken = getAccessToken();
					if (
						config.url !== "/auth/login" &&
						config.url !== "/auth/admin/login" &&
						!config.url.includes("auth/first-password")
					) {
						const isTokenValid = checkTokenExpired(accessToken);
						if (!isTokenValid) {
							console.log("Token expired, sent refresh request...");
							const { data } = await axios.post(
								"http://localhost:4000/api/auth/refresh",
								{},
								{ withCredentials: true }
							);
							setAccessToken(data.access_token);
							console.log("Refresh token request sent successfully");
						}
						config.headers["Authorization"] = "Bearer " + getAccessToken();
					}
					resolve(config);
				} catch (error) {
					localStorage.removeItem("user_id");
					window.location.href = "/login";
					reject(error);
				} finally {
					sem.leave();
				}
			});
		});
	},
	(error) => {
		return Promise.reject(error);
	}
);

export default instance;
