import { useQuery } from "@tanstack/react-query";
import { getMissions } from "../api/missionServices";
import { useCurrentProjectState } from "../store/currentProjectStore";
import { useCurrentUserState } from "../store/currentUserStore";
import { useParams } from "react-router-dom";

const cleanProjectId = (value) => (value && value !== "undefined" && value !== "null" ? value : null);

export const useUserMissions = () => {
	const { currentUser } = useCurrentUserState();
	const { currentProject } = useCurrentProjectState();
	const { id: projectIdParam } = useParams();
	const projectId = cleanProjectId(currentProject?._id) || cleanProjectId(projectIdParam);

	const { data, isLoading } = useQuery({
		queryKey: ["users", currentUser?._id, "missions", projectId],
		enabled: !!currentUser && !!projectId,
		queryFn: () => getMissions(projectId, currentUser?.role.position, currentUser?._id),
	});

	return { missions: data?.results || [], isLoading, projectId };
};
