import { Box } from "@mui/material";
import ModuleTitle from "../../components/atoms/typographies/titles/ModuleTitle";
import ReturnButton from "../../components/atoms/buttons/ReturnButton";

const styles = {
	headerContainer: {
		display: "flex",
		flexDirection: "row",
		justifyContent: "space-between",
		padding: "10px",
		width: "100%",
	},
	headerContainerWithReturn: {
		display: "flex",
		flexDirection: "row",
		justifyContent: "space-between",
		padding: "5px",
		width: "100%",
	},
	title: {
		display: "flex",
		flexDirection: "row",
		alignItems: "center",
	},
	toolbox: {
		display: "flex",
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-evenly",
		gap: "10px",
	},
};

const ModuleHeaderWrapper = ({ title, titleTag, tools, onClickReturn }) => {
	return (
		<Box sx={onClickReturn ? styles.headerContainerWithReturn : styles.headerContainer}>
			<Box sx={styles.title}>
				{onClickReturn ? <ReturnButton onClick={onClickReturn} /> : null}
				<ModuleTitle child={title} />
				{titleTag ? titleTag : null}
			</Box>
			<Box sx={styles.toolbox}>{tools}</Box>
		</Box>
	);
};

export default ModuleHeaderWrapper;
