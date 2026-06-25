import { useQuery } from "@tanstack/react-query";
import { getUserProjects } from "../api/projectServices";
import { useCurrentUserState } from "../store/currentUserStore";

export const useUserProjects = () => {
	const { currentUser } = useCurrentUserState();
	const { data, isLoading } = useQuery({
		queryKey: ["users", currentUser?._id, "projects"],
		enabled: !!currentUser,
		queryFn: () => getUserProjects(currentUser?._id),
	});

	return { projects: data?.results, isLoading };
};
