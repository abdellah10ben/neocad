import API from "./APIClient";

export async function getFormsTemplate() {
  const { data } = await API.get("/forms/templates");
  return data;
}

export async function getFormDataTemplate(formId) {
  const { data } = await API.get(`/forms/templates/${formId}`);
  return data;
}

export async function createFormField(
  formfieldProps,
  templateProps,
  section_id
) {
  const { data } = await API.post(
    "/forms/templates/formfields",
    formfieldProps
  );
  const sectionProps = {
    section_id: section_id,
    form_field: data.results,
  };
  const { sectionUpdate } = await API.patch(
    `/forms/templates/${templateProps._id}/formfields`,
    sectionProps
  );
  return sectionUpdate;
}

export async function createSection(formProps, form_id) {
  const { data } = API.patch(`/forms/templates/${form_id}`, formProps);
  return data;
}

export async function createInstanceForm(formProps) {
  console.log("props: ", formProps);
  const { data } = API.post("/forms/instances", formProps);
  console.log(data);
  return data;
}
