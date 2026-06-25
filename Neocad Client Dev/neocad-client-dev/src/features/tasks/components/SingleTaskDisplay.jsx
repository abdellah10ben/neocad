import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import ArchiveIcon from "@mui/icons-material/Archive";
import { Grid } from "@mui/material";
import { updateOneTask } from "../../../api/taskServices";
import ClassicIconButton from "../../../components/atoms/buttons/IconButton";
import Loader from "../../../components/atoms/icons/Loader";
import FullPageHeader from "../../../layouts/containers/FullPageHeader";
import { useCurrentProjectState } from "../../../store/currentProjectStore";
import { useTaskData } from "../hooks/useTaskData";
import { DescriptionCard } from "../../../components/molecules/cards/descriptionCard/DescriptionCard";
import ReminderTaskCard from "../../../components/molecules/cards/remindersCards/task/ReminderTaskCard";
import { TasksResumedCard } from "../index";
import TeamCard from "../../../components/molecules/cards/teamCard/TeamCard";
import { useToggle } from "../../../hooks/useToggle";
import TextButton from "../../../components/atoms/buttons/TextButton";
import CustomModal from "../../../layouts/containers/CustomModal";
import FormHeader from "../../../components/molecules/forms/FormHeader";
import ValidationForm from "../../../components/organisms/forms/validationForm/ValidationForm";
import TaskFormsCard from "./TaskFormsCard";

function SingleTaskDisplay() {
  const { id: taskId } = useParams();
  const { currentProject } = useCurrentProjectState();
  const queryClient = useQueryClient();

  const { task, isLoading } = useTaskData(taskId);
  const [isOpenValidationTask, setIsOpenValidationTask] = useToggle();
  // update task with mutation
  const { mutate: mutateTask } = useMutation({
    mutationFn: (data) => updateOneTask(data, task?._id),
    onSuccess: () => queryClient.invalidateQueries(["tasks", task?._id]),
  });
  if (isLoading) {
    return <Loader />;
  }
  return (
    <>
      <FullPageHeader
        withReturn={`/projects/${currentProject?._id}/missions/${task.mission_id._id}`}
        title={task?.name}
        tools={
          <>
            {task.is_completed ? null : (
              <TextButton type="button" onClick={setIsOpenValidationTask}>
                Tâche complétée ?
              </TextButton>
            )}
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

      <Grid container sx={styles.mainContainer} spacing={3} direction="row">
        <Grid
          item
          container
          xs={5}
          lg={5}
          spacing={3}
          direction="column"
          alignItems="stretch"
          height="100%"
        >
          <Grid item xs={4} lg={4}>
            <DescriptionCard state={task} mutation={mutateTask} />
          </Grid>

          <Grid item xs lg>
            <ReminderTaskCard task={task} />
          </Grid>
        </Grid>
        <Grid
          item
          container
          xs={4}
          lg={4}
          direction="column"
          spacing={3}
          alignItems="stretch"
          height="100%"
        >
          <Grid item xs={5} lg={5}>
            <TaskFormsCard task={task} />
          </Grid>
          <Grid item>
            <TeamCard task={task} />
          </Grid>
        </Grid>
        <Grid container item xs alignItems="stretch">
          <Grid item xs lg spacing={3}>
            <TasksResumedCard tasks={task.related_tasks} mainTask={task} />
          </Grid>
        </Grid>
        {/* <Grid item container xs={4} lg={4} direction="column" spacing={3} alignItems="stretch">
					<Grid item xs lg>
						<FilesDisplayCard state={task} entity={"task"} typeOfDoc={"files"} />
					</Grid>
					<Grid item xs lg>
						<ClassicContainer variant="classic"></ClassicContainer>
				</Grid>*/}
      </Grid>
      <CustomModal
        handleClose={setIsOpenValidationTask}
        open={isOpenValidationTask}
      >
        <FormHeader
          title={"Documents pour complétion de tâche"}
          handleClose={setIsOpenValidationTask}
        />
        <ValidationForm task={task} handleClose={setIsOpenValidationTask} />
      </CustomModal>
    </>
  );
}

const styles = {
  mainContainer: {
    height: "100%",
  },
};

export default SingleTaskDisplay;
