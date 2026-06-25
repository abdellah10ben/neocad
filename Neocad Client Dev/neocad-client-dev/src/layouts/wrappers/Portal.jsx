import { Box, Paper } from "@mui/material";
import theme from "../../style/theme";

const Portal = ({ children }) => {
	return (
		<Paper sx={styles.paper}>
			<Box component={"div"} sx={styles.loginContainer}>
				{children}
			</Box>
		</Paper>
	);
};

const styles = {
	paper: {
		backgroundColor: theme.palette.background.main,
		width: "100%",
		height: "100vh",
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		borderRadius: 0,
	},
	loginContainer: {
		backgroundColor: theme.palette.enhancedContainer.light,
		display: "flex",
		flexDirection: "column",
		justifyContent: "space-around",
		alignItems: "center",
		padding: "25px",
		border: "1.5px solid",
		borderColor: "primary.main",
		borderRadius: "15px",
		maxWidth: "80%",
	},
};

export default Portal;
