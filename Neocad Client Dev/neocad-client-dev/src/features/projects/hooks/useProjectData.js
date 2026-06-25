import { useQuery } from "@tanstack/react-query";
import { getOneProject } from "../../../api/projectServices";

export const useProjectData = (projectId) => {
	const { data, isLoading } = useQuery({
		queryKey: ["projects", projectId],
		enabled: !!projectId && projectId !== "undefined",
		queryFn: () => getOneProject(projectId),
	});

	return { project: data?.results, isLoading };
};
