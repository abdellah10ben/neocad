import { useQuery } from "@tanstack/react-query";
import { getMissionData } from "../../../api/missionServices";

export const useMissionData = (missionId) => {
	const { data, isLoading } = useQuery({
		queryKey: ["missions", missionId],
		queryFn: () => getMissionData(missionId),
	});

	return { mission: data?.results, isLoading };
};
