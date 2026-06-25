import { getTasksOfOneMission } from "../../../api/taskServices";
import { useQuery } from "@tanstack/react-query";

//
export const useTasksOfOneMissionData = (missionId) => {
  const { data, isLoading } = useQuery({
    queryKey: ["missions", missionId, "tasks"],
    queryFn: () => getTasksOfOneMission(missionId),
  });
  return { tasks: data?.results, isLoading };
};
