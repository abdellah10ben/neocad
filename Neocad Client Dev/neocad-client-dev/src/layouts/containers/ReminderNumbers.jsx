import { Box } from "@mui/material";
import { useUserTasks } from "../../hooks/useUserTasks";
import Loader from "../../components/atoms/icons/Loader";
import FormTitle from "../../components/atoms/typographies/titles/FormTitle";
import DataGrid from "../../components/molecules/dataGrid/DataGrid";

const ReminderNumbers = () => {
	const { tasks, isLoading } = useUserTasks();

	if (isLoading) {
		return <Loader />;
	}

	return (
		<Box component="div" sx={styles.mainContainer}>
			<FormTitle>Tâches du jour :</FormTitle>
			<br />
			<Box component="div" sx={styles.tab}>
				<DataGrid dataList={tasks} module={"tasks"} />
			</Box>
		</Box>
	);
};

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

export default ReminderNumbers;
