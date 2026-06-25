import { useQuery } from "@tanstack/react-query";
import { getAllProjectLots } from "../api/projectServices";
import { useCurrentProjectState } from "../store/currentProjectStore";

export const useProjectLots = () => {
	const { currentProject } = useCurrentProjectState();
	const { data, isLoading } = useQuery({
		queryKey: ["lots", currentProject?._id],
		enabled: !!currentProject?._id,
		queryFn: () => getAllProjectLots(currentProject?._id),
	});

	return { lots: data?.results, isLoading };
};
