import { useQuery } from "@tanstack/react-query";
import { getAllPriorities } from "../api/missionServices";

export const usePriorities = () => {
	const { data, isLoading } = useQuery({
		queryKey: ["priorities"],
		queryFn: () => getAllPriorities(),
	});

	return { priorities: data?.results, isLoading };
};
