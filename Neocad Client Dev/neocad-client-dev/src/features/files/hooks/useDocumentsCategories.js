import { useCurrentProjectState } from "../../../store/currentProjectStore";
import { useQuery } from "@tanstack/react-query";
import { getDocumentsCategories } from "../../../api/documentServices";

export const useDocumentsCategories = () => {
	const { currentProject } = useCurrentProjectState();
	const { data, isLoading } = useQuery({
		queryKey: ["documents", "categories", currentProject._id],
		queryFn: () => getDocumentsCategories(),
	});
	return { docsCategories: data?.results, isLoading };
};
