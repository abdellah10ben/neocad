import TasksResumedCardView from "./TasksResumedCard.View";
import Loader from "../../../components/atoms/icons/Loader";

const TasksResumedCard = ({ tasks, mission, mainTask, isLoading }) => {
  const isRelatedTasks = !!mainTask;

  if (isLoading) {
    return <Loader />;
  }
  return (
    <TasksResumedCardView
      mission={mission}
      tasks={tasks}
      isRelatedTasks={isRelatedTasks}
      mainTask={mainTask}
    />
  );
};

export default TasksResumedCard;
