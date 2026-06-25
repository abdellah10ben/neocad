import { useQuery } from "@tanstack/react-query";
import { getAllUsers } from "../api/userServices";

export const useAllUsers = () => {
	const { data, isLoading } = useQuery({
		queryKey: ["users"],
		queryFn: () => getAllUsers(),
	});

	return { users: data?.results, isLoading };
};
