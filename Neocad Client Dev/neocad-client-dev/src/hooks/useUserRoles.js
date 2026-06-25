import { useQuery } from "@tanstack/react-query";
import { getAllUserRoles } from "../api/userServices";
import { useCurrentUserState } from "../store/currentUserStore";

export const useUserRoles = () => {
	const { currentUser } = useCurrentUserState();
	const { data, isLoading } = useQuery({
		queryKey: ["userRoles"],
		enabled: currentUser.role?.position <= 2,
		queryFn: () => getAllUserRoles(),
	});

	return { userRoles: data?.results, isLoading };
};
