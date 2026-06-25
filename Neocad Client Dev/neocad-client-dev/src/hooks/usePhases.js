import { useQuery } from "@tanstack/react-query";
import { getAllPhases } from "../api/phasesServices";

export const usePhases = () => {
	const { data, isLoading } = useQuery({
		queryKey: ["phases"],
		queryFn: () => getAllPhases(),
	});

	return { phases: data?.results, isLoading };
};
