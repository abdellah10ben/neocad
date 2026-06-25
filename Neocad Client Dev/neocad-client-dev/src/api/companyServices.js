import API from "./APIClient";

export async function getSireneAPIToken() {
	const { data } = await API.get(`/companies/sirene-token`);
	return data;
}

export async function getCompanyData(id, withQuery) {
	let query = "";
	if (withQuery) {
		const filter = withQuery.join(",");
		query = `?with_data=${filter}`;
	}
	const { data } = await API.get(`/companies/${id}${query}`);
	return data;
}

export async function createCompany(companyProps) {
	const { data } = await API.post(`/companies/`, companyProps);
	return data;
}

export async function getAllCompanies(withQuery) {
	let query = "";
	if (withQuery) {
		const filter = withQuery.join(",");
		query = `?with_data=${filter}`;
	}
	const { data } = await API.get(`/companies/${query}`);
	return data;
}

export async function getAllCompanyTypes() {
	const { data } = await API.get(`/companies/types`);
	return data;
}

export async function updateCompanyData(id, companyProps) {
	const { data } = await API.patch(`/companies/${id}`, companyProps);
	return data;
}

export async function getCompanyUsers(id) {
	const { data } = await API.get(`/companies/${id}/users`);
	return data;
}

export async function uploadCompaniesWithCSV(fileData) {
	const { data } = await API.post(`/companies/upload`, fileData, {
		headers: {
			"Content-Type": "multipart/form-data",
		},
	});
	return data;
}
