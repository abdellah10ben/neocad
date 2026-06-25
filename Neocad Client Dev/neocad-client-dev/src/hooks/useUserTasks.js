import { useQuery } from "@tanstack/react-query";
import { getUserTasks } from "../api/taskServices";
import { useCurrentProjectState } from "../store/currentProjectStore";
import { useCurrentUserState } from "../store/currentUserStore";

export const useUserTasks = () => {
	const { currentUser } = useCurrentUserState();
	const { currentProject } = useCurrentProjectState();

	const { data, isLoading } = useQuery({
		queryKey: ["users", currentUser?._id, "tasks", currentProject?._id],
		enabled: !!currentUser && !!currentProject,
		queryFn: () => getUserTasks(currentUser?._id, currentProject?._id),
	});

	return { tasks: data?.results, isLoading };
};
