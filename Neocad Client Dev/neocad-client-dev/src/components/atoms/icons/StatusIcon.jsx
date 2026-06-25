//function that return an icon depending on the completion and verification of the task
import DoneAllIcon from "@mui/icons-material/DoneAll";
import DoneIcon from "@mui/icons-material/Done";
import PendingIconColored from "./PendingIconColored";
import { getDelayColorOfTheTask } from "../../../utils/date";

export function StatusIcon({ task }) {
  if (task.is_completed && task.is_validated) {
    return <DoneAllIcon sx={{ paddingRight: "5px" }} />;
  } else if (task.is_completed && !task.is_validated) {
    return <DoneIcon sx={{ paddingRight: "5px" }} />;
  } else {
    return (
      <PendingIconColored
        variant={getDelayColorOfTheTask(task.start_date, task.end_date)}
      />
    );
  }
}
