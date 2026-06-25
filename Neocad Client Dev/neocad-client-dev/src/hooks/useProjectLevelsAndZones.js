import { useQuery } from "@tanstack/react-query";
import {
  getAllLevelsOfProject,
  getAllZonesOfLevelOfProject,
} from "../api/projectServices";
import { useCurrentProjectState } from "../store/currentProjectStore";
import { useParams } from "react-router-dom";

const cleanProjectId = (value) => (value && value !== "undefined" && value !== "null" ? value : null);

export const useProjectLevelsAndZones = (selectedLevel, projectIdOverride) => {
  const { currentProject } = useCurrentProjectState();
  const { id: projectIdParam } = useParams();
  const projectId =
    cleanProjectId(projectIdOverride) ||
    cleanProjectId(currentProject?._id) ||
    cleanProjectId(projectIdParam);
  const { data, isLoading: isLoadingLevels } = useQuery({
    queryKey: ["levels", projectId],
    enabled: !!projectId,
    queryFn: () => getAllLevelsOfProject(projectId),
  });

  const { data: zonesData, isLoading: isLoadingZones } = useQuery({
    queryKey: ["zones", projectId, selectedLevel],
    enabled: !!projectId && !!selectedLevel && !isLoadingLevels,
    //enabled: !!levelSelected?.value && !isLoadingLevels,
    queryFn: () =>
      getAllZonesOfLevelOfProject(projectId, selectedLevel),
  });

  return {
    levels: data?.results,
    isLoadingLevels,
    zones: zonesData?.results,
    isLoadingZones,
  };
};
