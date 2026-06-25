import { useCurrentProjectState } from "../../../store/currentProjectStore";
import { useQuery } from "@tanstack/react-query";
import { getDocuments } from "../../../api/documentServices";
import { useParams } from "react-router-dom";

const cleanProjectId = (value) => (value && value !== "undefined" && value !== "null" ? value : null);

export const useFiles = () => {
	const { currentProject } = useCurrentProjectState();
	const { id: projectIdParam } = useParams();
	const projectId = cleanProjectId(currentProject?._id) || cleanProjectId(projectIdParam);
	const { data, isLoading, refetch } = useQuery({
		queryKey: ["files", projectId],
		enabled: !!projectId,
		queryFn: () => getDocuments(projectId),
	});
	return { files: data?.results, isLoading, refetch, projectId };
};
