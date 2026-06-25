import ClassicContainer from "../../../../../layouts/containers/ClassicContainer";
import CardHeader from "../../../../../layouts/containers/CardHeader";
import Description from "../../../../atoms/typographies/Description";
import { Box } from "@mui/material";
import Tag from "../../../../atoms/labels/Tag";

const styles = {
  body: {
    display: "flex",
    justifyContent: "flex-start",
    flexDirection: "column",
    height: "100%",
  },
};

const ReminderMissionCardView = ({ mission }) => {
  return (
    <ClassicContainer variant={"classic"}>
      <CardHeader
        title={"Rappels"}
        tool={
          mission.category ? (
            <Tag colors={mission.category.colors}>{mission.category.name}</Tag>
          ) : null
        }
      />
      <br />
      <Box component="div" sx={styles.body}>
        {mission.phase_id ? (
          <Description child={`Phase : ${mission.phase_id.name}`} />
        ) : (
          <Description child={"Phase non renseignée"} />
        )}
        {mission.mission_manager ? (
          <Description
            child={`Manager: ${mission.mission_manager.firstname} ${mission.mission_manager.lastname}, ${mission.mission_manager.email}`}
          />
        ) : (
          <Description child={"Pas de manager de mission renseignée"} />
        )}
      </Box>
    </ClassicContainer>
  );
};

export default ReminderMissionCardView;
