import TaskCardView from "./TaskCard.View";

import { useNavigate } from "react-router-dom";
import { useCurrentProjectState } from "../../../store/currentProjectStore";
import { getDelayColorOfTheTask } from "../../../utils/date";

const TaskCard = ({ task, setTasksList, index }) => {
  const navigate = useNavigate();
  const { currentProject } = useCurrentProjectState();
  const formattedTaskData = (task) => {
    return {
      ...task,
      is_overdue:
        getDelayColorOfTheTask(task.start_date, task.end_date) === "late"
          ? "urgent"
          : "classic",
    };
  };
  function onClickDisplaySingleTask() {
    navigate(`/projects/${currentProject?._id}/tasks/${task._id}`);
  }
  const formatted = formattedTaskData(task);
  return (
    <TaskCardView
      task={formatted}
      onClickDisplaySingleTask={onClickDisplaySingleTask}
      setTasksList={setTasksList}
      index={index}
    />
  );
};

export default TaskCard;
