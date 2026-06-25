import { Box } from "@mui/material";
import theme from "../../style/theme";

const styles = {
	page: {
		width: "100%",
		height: "100%",
		display: "flex",
		flexDirection: "column",
		justifyContent: "space-between",
	},
	header: {
		width: "100%",
		paddingBottom: "20px",
		backgroundColor: "#FFFFFF",
		boxShadow: theme.palette.boxShadow.main,
		border: "solid 1px",
		borderColor: "#EDEDED",
		borderRadius: "10px",
		padding: "5px",
		marginBottom: "15px",
	},
	body: {
		width: "100%",
		height: "100%",
	},
};

const ModuleDashboardLayer = ({ header, body }) => {
	return (
		<Box sx={styles.page}>
			<Box sx={styles.body}>{body}</Box>
		</Box>
	);
};

export default ModuleDashboardLayer;
