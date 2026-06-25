import axios from "axios";
import { getSireneAPIToken } from "../api/companyServices";

let sireneAPI_accessToken = null;
export function setSireneAPIAccessToken(token) {
	sireneAPI_accessToken = token;
}
export function getSireneAPIAccessToken() {
	return sireneAPI_accessToken;
}

const instance = axios.create({
	baseURL: "https://api.insee.fr",
	headers: {
		Authorization: "Bearer " + getSireneAPIAccessToken(),
		"Content-Type": "application/json",
	},
});

instance.interceptors.request.use(
	async (config) => {
		if (!sireneAPI_accessToken) {
			const data = await getSireneAPIToken();
			setSireneAPIAccessToken(data.results);
		}
		config.headers["Authorization"] = "Bearer " + getSireneAPIAccessToken();
		return config;
	},
	(error) => {
		return Promise.reject(error);
	}
);

export default instance;
