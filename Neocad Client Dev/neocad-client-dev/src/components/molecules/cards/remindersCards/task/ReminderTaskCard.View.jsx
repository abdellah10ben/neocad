import Description from "../../../../atoms/typographies/Description";
import ClassicContainer from "../../../../../layouts/containers/ClassicContainer";
import CardHeader from "../../../../../layouts/containers/CardHeader";
import { Box } from "@mui/material";
import { StatusIcon } from "../../../../atoms/icons/StatusIcon";
import MissionNameForTasks from "../../../../atoms/typographies/details/MissionNameForTasks";

const styles = {
  body: {
    display: "flex",
    justifyContent: "flex-start",
    flexDirection: "column",
    height: "100%",
    alignItems: "flex-start",
  },
};

const ReminderTaskCardView = ({ task }) => {
  return (
    <ClassicContainer variant={"classic"}>
      <CardHeader title={"Informations"} tool={<StatusIcon task={task} />} />
      <br />
      <Box component="div" sx={styles.body}>
        {task.created_by && (
          <Description
            child={`Créé par ${task?.created_by.firstname} ${task?.created_by.lastname}`}
          />
        )}
        {task.mission_id && (
          <MissionNameForTasks>{task.mission_id.name}</MissionNameForTasks>
        )}
      </Box>
    </ClassicContainer>
  );
};

export default ReminderTaskCardView;
