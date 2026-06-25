import { useParams } from "react-router-dom";
import ArchiveIcon from "@mui/icons-material/Archive";
import ClassicIconButton from "../../../components/atoms/buttons/IconButton";
import Loader from "../../../components/atoms/icons/Loader";
import FullPageHeader from "../../../layouts/containers/FullPageHeader";
import { useMissionData } from "../hooks/useMissionData";
import { Box } from "@mui/material";
import { DescriptionCard } from "../../../components/molecules/cards/descriptionCard/DescriptionCard";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateOneMission } from "../../../api/missionServices";
import ReminderMissionCard from "../../../components/molecules/cards/remindersCards/mission/ReminderMissionCard";
import TeamCard from "../../../components/molecules/cards/teamCard/TeamCard";
import FilesDisplayCard from "../../../components/molecules/cards/filesDisplayCard/FilesDisplayCard";
import TasksResumedCard from "../../tasks/components/TasksResumedCard";
import { useTasksOfOneMissionData } from "../../tasks/hooks/useTasksOfOneMissionData";
import TextButton from "../../../components/atoms/buttons/TextButton";
import { useToggle } from "../../../hooks/useToggle";
import CustomModal from "../../../layouts/containers/CustomModal";
import AddMissionForm from "./AddMissionForm";
import FormHeader from "../../../components/molecules/forms/FormHeader";
import PlanAnalysisCard from "./PlanAnalysisCard";

function SingleMissionDisplay() {
  const { id: missionId } = useParams();
  const queryClient = useQueryClient();
  const [isOpen, setIsOpen] = useToggle(false);
  const { mission, isLoading } = useMissionData(missionId);
  const { tasks, isLoading: isLoadingTasks } =
    useTasksOfOneMissionData(missionId);
  // update mission with mutation
  const { mutate: mutateMission } = useMutation({
    mutationFn: (data) => updateOneMission(data, mission?._id),
    onSuccess: () => queryClient.invalidateQueries(["missions", mission?._id]),
  });

  if (isLoading) {
    return <Loader />;
  }
  return (
    <>
      <FullPageHeader
        withReturn={`/projects/${mission?.project_id}/missions`}
        title={mission?.name}
        tools={
          <>
            <TextButton type="button" onClick={setIsOpen}>
              Dupliquer cette mission
            </TextButton>
            <ClassicIconButton
              icon={<ArchiveIcon />}
              size={"medium"}
              onClick={() => console.log("archivé")}
              variant={"contained"}
              type={"button"}
            />
          </>
        }
      />

      <Box sx={styles.mainContainer}>
        <Box sx={styles.primaryColumn}>
          <DescriptionCard state={mission} mutation={mutateMission} moreInfo />
          <TasksResumedCard
            tasks={tasks}
            mission={mission}
            isLoading={isLoadingTasks}
          />
        </Box>

        <Box sx={styles.sideColumn}>
          <ReminderMissionCard mission={mission} />
          <TeamCard mission={mission} />
          <PlanAnalysisCard mission={mission} />
          <FilesDisplayCard
            state={mission}
            entity={"mission"}
            typeOfDoc={"files"}
          />
        </Box>
      </Box>
      <CustomModal handleClose={setIsOpen} open={isOpen}>
        <FormHeader title={"Dupliquer la mission"} handleClose={setIsOpen} />
        <AddMissionForm
          handleClose={setIsOpen}
          defaultValueDuplicatedMission={mission}
        />
      </CustomModal>
    </>
  );
}

const styles = {
  mainContainer: {
    width: "100%",
    minHeight: "70vh",
    display: "grid",
    gridTemplateColumns: {
      xs: "1fr",
      lg: "minmax(0, 1.6fr) minmax(320px, .9fr)",
    },
    gap: "24px",
    alignItems: "start",
  },
  primaryColumn: {
    display: "grid",
    gridTemplateRows: "auto minmax(420px, 1fr)",
    gap: "24px",
    minWidth: 0,
  },
  sideColumn: {
    display: "grid",
    gridTemplateColumns: {
      xs: "1fr",
      md: "repeat(2, minmax(0, 1fr))",
      lg: "1fr",
    },
    gap: "24px",
    minWidth: 0,
  },
};

export default SingleMissionDisplay;
