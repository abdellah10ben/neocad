import MissionCardView from "./MissionCard.View";
import { useNavigate } from "react-router-dom";
import { useCurrentProjectState } from "../../../store/currentProjectStore";

const MissionCard = ({ mission, categoriesList, index }) => {
  const { currentProject } = useCurrentProjectState();
  const navigate = useNavigate();
  //function that retrieve the right color associated to a category
  function getRightColor(mission_category, categoriesList) {
    const index = categoriesList.findIndex(
      (element) => element._id === mission_category
    );
    return categoriesList[index];
  }

  //format data of the mission for display
  const formattedMissionData = (mission) => {
    return {
      ...mission,
      category: mission.mission_category
        ? getRightColor(mission.mission_category, categoriesList)
        : null,
    };
  };
  const formatted = formattedMissionData(mission);
  function onClickDisplaySingleMission() {
    navigate(`/projects/${currentProject?._id}/missions/${mission._id}`);
  }
  return (
    <MissionCardView
      index={index}
      mission={formatted}
      onClickDisplaySingleMission={onClickDisplaySingleMission}
    />
  );
};

export default MissionCard;
