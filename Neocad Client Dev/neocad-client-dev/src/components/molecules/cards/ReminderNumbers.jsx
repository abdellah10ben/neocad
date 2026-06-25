import { Box } from "@mui/material";
import FormTitle from "../../../../../neocad-client/src/components/atoms/typographies/titles/FormTitle";
import DataGrid from "../dataGrid/DataGrid";
import { useEffect, useState } from "react";
import { useProjectContext } from "../../stores/ProjectContext";
import { getUserTasks } from "../../services/tasksServices";
import { useUserInfos } from "../../stores/UserInfosContext";
import { getListFilteredByDate } from "../../../utils/filters";

const styles = {
  mainContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-around",
    alignContent: "center",
    width: "100%",
  },
  tab: {
    height: "300px",
  },
};

const ReminderNumbers = () => {
  const { projectsData } = useProjectContext();
  const { userInfos } = useUserInfos();
  const [tasksData, setTasksData] = useState([]);
  useEffect(() => {
    if (projectsData.current_project && userInfos._id) {
      getUserTasks(userInfos?._id, projectsData.current_project?._id)
        .then((data) => {
          const filteredList = getListFilteredByDate(2, data.results);
          setTasksData(filteredList);
        })
        .catch((error) => console.error(error));
    }
  }, [projectsData.current_project]);
  return (
    <Box component="div" sx={styles.mainContainer}>
      <FormTitle>Tâches du jour :</FormTitle>
      <br />
      <Box component="div" sx={styles.tab}>
        <DataGrid dataList={tasksData} module={"tasks"} />
      </Box>
    </Box>
  );
};

export default ReminderNumbers;
