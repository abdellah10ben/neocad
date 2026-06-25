import { useQuery } from "@tanstack/react-query";
import { getTaskData } from "../../../api/taskServices";

export const useTaskData = (taskId) => {
  const { data, isLoading } = useQuery({
    queryKey: ["tasks", taskId],
    queryFn: () => getTaskData(taskId),
  });

  return { task: data?.results, isLoading };
};
