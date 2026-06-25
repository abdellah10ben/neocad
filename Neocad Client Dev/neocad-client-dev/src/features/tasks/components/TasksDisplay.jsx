import { Grid } from "@mui/material";
import AddButton from "../../../components/atoms/buttons/AddButton";
import Loader from "../../../components/atoms/icons/Loader";
import Subtitle from "../../../components/atoms/typographies/Subtitle";
import TaskCard from "./TaskCard";
import FormHeader from "../../../components/molecules/forms/FormHeader";
import { useToggle } from "../../../hooks/useToggle";
import { useUserTasks } from "../../../hooks/useUserTasks";
import ClassicContainer from "../../../layouts/containers/ClassicContainer";
import CustomModal from "../../../layouts/containers/CustomModal";
import FullPageHeader from "../../../layouts/containers/FullPageHeader";
import CardsDisplayWrapper from "../../../layouts/wrappers/CardsDisplayWrapper";
import ModuleDashboardLayer from "../../../layouts/wrappers/ModuleDashboardLayer";
import { compareNumbers } from "../../../utils/filters";
import AddTaskForm from "./AddTaskForm";

function TasksDisplay() {
  const [open, setIsOpen] = useToggle();

  // get user missions
  const { tasks, isLoading } = useUserTasks();
  const tasksToDisplay = tasks?.sort(compareNumbers) || [];

  if (isLoading) return <Loader />;

  return (
    <>
      <FullPageHeader
        title={"Mes Tâches"}
        tools={<AddButton withLabel="Nouvelle tâche" onClick={setIsOpen} />}
      />
      <ModuleDashboardLayer
        body={
          tasksToDisplay.length > 0 ? (
            <CardsDisplayWrapper
              cards={tasksToDisplay?.map((task, index) => (
                <Grid item key={task._id}>
                  <TaskCard index={index} task={task} />
                </Grid>
              ))}
              numberPerRow={4}
            />
          ) : (
            <ClassicContainer variant="classic">
              <Subtitle
                child={
                  tasksToDisplay && tasksToDisplay.length > 0
                    ? "Aucune tâche ne correspond à votre recherche"
                    : "Ajouter votre première tâche..."
                }
              />
            </ClassicContainer>
          )
        }
      />
      <CustomModal open={open} handleClose={setIsOpen}>
        <FormHeader title={"Ajouter une tâche"} handleClose={setIsOpen} />
        <AddTaskForm handleClose={setIsOpen} />
      </CustomModal>
    </>
  );
}

export default TasksDisplay;
