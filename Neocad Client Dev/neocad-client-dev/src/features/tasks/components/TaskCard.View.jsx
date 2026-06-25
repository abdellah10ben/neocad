import { Box } from "@mui/material";

import Subtitle from "../../../components/atoms/typographies/Subtitle";
import Description from "../../../components/atoms/typographies/Description";
import DateDisplayCard from "../../../components/atoms/typographies/details/DateDisplayCard";
import ColorPriorityLabel from "../../../components/atoms/labels/ColorPriorityLabel";
import { StatusIcon } from "../../../components/atoms/icons/StatusIcon";
import MissionNameForTasks from "../../../components/atoms/typographies/details/MissionNameForTasks";

import FormHeader from "../../../components/molecules/forms/FormHeader";
import { useState } from "react";
//import SmallTextAddButton from "../../../components/atoms/buttons/SmallTextAddButton";
import ClassicContainer from "../../../layouts/containers/ClassicContainer";
import CustomModal from "../../../layouts/containers/CustomModal";
import { useCurrentUserState } from "../../../store/currentUserStore";
//import AssignTaskForm from "../../forms/assignTaskForm/AssignTaskForm";

const TaskCardView = ({ task, onClickDisplaySingleTask }) => {
  const { currentUser } = useCurrentUserState();
  const [openPopOver, setOpenPopOver] = useState(false);
  const handleOpenPopOver = () => {
    setOpenPopOver(true);
  };
  const handleClosePopOver = () => setOpenPopOver(false);
  return (
    <>
      <ClassicContainer variant={task.is_overdue}>
        <Box component="div" sx={styles.header}>
          <Box
            component="div"
            sx={styles.title}
            onClick={onClickDisplaySingleTask}
          >
            {task.priority_id && (
              <ColorPriorityLabel level={task.priority_id.position} />
            )}
            {task.name && <Subtitle child={task.name} />}
          </Box>
          {task.mission_id && (
            <MissionNameForTasks>{task.mission_id.name}</MissionNameForTasks>
          )}
        </Box>
        <br />
        <Box component="div" sx={styles.body}>
          {task.description && <Description child={task.description} />}
          {/* <Box component="div" sx={styles.participants}>
						<>
							{task?.assigned_to_users[0] ? (
								task?.assigned_to_users.map((element) => (
									<Description
										key={task.assigned_to_users?._id}
										child={`Assigné à ${element?.firstname} ${element.lastname}`}
									/>
								))
							) : (
								<>
									<SmallTextAddButton onClick={() => handleOpenPopOver()} />
									<Description child={`Assigné à personne`} />
								</>
							)}
						</>
					</Box> */}
          <br />
          <DateDisplayCard
            start={task.start_date}
            end={task.end_date}
            icon={<StatusIcon task={task} />}
          />
        </Box>
      </ClassicContainer>
      {currentUser.role.position <= 2 ? (
        <CustomModal handleClose={handleClosePopOver} open={openPopOver}>
          <FormHeader
            title={"Assigner un collaborateur"}
            handleClose={handleClosePopOver}
          />
          {/* <AssignTaskForm task={task} handleClose={handleClosePopOver} setTasksList={setTasksList} index={index} /> */}
        </CustomModal>
      ) : null}
    </>
  );
};

const styles = {
  body: {
    height: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    width: "100%",
    alignItems: "flex-start",
  },
  header: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
  },
  title: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    cursor: "pointer",
  },
  participants: {
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
  },
};

export default TaskCardView;
