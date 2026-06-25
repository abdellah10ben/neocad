import API from "./APIClient";

const hasValue = (value) => value !== undefined && value !== null && value !== "";
const toFormValue = (value) => (typeof value === "object" && value !== null && value._id ? value._id : value);

function appendDocumentFormData(documentProps) {
	const formData = new FormData();
	const { file, filters, ...fields } = documentProps;

	if (file) formData.append("file", file);

	Object.entries(fields).forEach(([key, value]) => {
		const formValue = toFormValue(value);
		if (hasValue(formValue)) formData.append(key, formValue);
	});

	if (filters) {
		Object.entries(filters).forEach(([key, value]) => {
			const formValue = toFormValue(value);
			if (hasValue(formValue)) formData.append(`filters[${key}]`, formValue);
		});
	}

	return formData;
}

export async function addOneDocumentToProject(documentProps) {
	const formData = appendDocumentFormData(documentProps);
	const { data } = await API.post("/documents/", formData);
	return data;
}

export async function addNewDocumentVersion(docId, documentProps) {
	const formData = appendDocumentFormData(documentProps);
	const { data } = await API.post(`/documents/${docId}/new`, formData);
	return data;
}

export async function getDocuments(id, filters = {}) {
	const params = new URLSearchParams();

	if (id) params.append("project_id", id);
	if (filters.missionId) params.append("mission_id", filters.missionId);
	if (filters.zone) params.append("zone", filters.zone);
	if (filters.level) params.append("level", filters.level);
	if (filters.document_category) params.append("document_category", filters.document_category);

	const query = params.toString();
	if (!query) {
		return { success: true, results: [] };
	}

	const { data } = await API.get(`/documents/?${query}`);
	return data;
}

export async function addOneDocumentCategory(categoryProps) {
	const { data } = await API.post("/documents/categories", categoryProps);
	return data;
}

export async function getDocumentsCategories() {
	const { data } = await API.get("/documents/categories");
	return data;
}
