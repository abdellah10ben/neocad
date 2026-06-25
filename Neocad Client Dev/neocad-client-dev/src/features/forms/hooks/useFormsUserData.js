import { useQuery } from "@tanstack/react-query";
import {
  getFormDataTemplate,
  getFormsTemplate,
} from "../../../api/formsServices";

export const useFormsUserData = (projectId) => {
  const { data, isLoading } = useQuery({
    queryKey: ["forms", projectId],
    queryFn: () => getFormsTemplate(),
  });

  return { forms: data?.results, isLoading };
};

export const useFormData = (formId) => {
  const { data, isLoading } = useQuery({
    queryKey: ["forms", formId],
    queryFn: () => getFormDataTemplate(formId),
  });

  return { form: data?.results, isLoading };
};
