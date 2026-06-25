import { useQuery } from "@tanstack/react-query";
import { getAllMissionCategories } from "../api/missionServices";
import { useCurrentProjectState } from "../store/currentProjectStore";
import { useParams } from "react-router-dom";

const cleanProjectId = (value) => (value && value !== "undefined" && value !== "null" ? value : null);

export const useMissionCategories = () => {
	const { currentProject } = useCurrentProjectState();
	const { id: projectIdParam } = useParams();
	const projectId = cleanProjectId(currentProject?._id) || cleanProjectId(projectIdParam);
	const { data, isLoading } = useQuery({
		queryKey: ["missions", "categories", projectId],
		enabled: !!projectId,
		queryFn: () => getAllMissionCategories(projectId),
	});

	return { missionCategories: data?.results, isLoading };
};
