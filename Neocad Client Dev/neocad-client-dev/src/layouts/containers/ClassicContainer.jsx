import { Box } from "@mui/material";
import theme from "../../style/theme";

const styles = {
	classic: {
		border: "solid 1px",
		borderColor: "#EDEDED",
		borderRadius: "10px",
		display: "flex",
		flexDirection: "column",
		justifyContent: "space-between",
		backgroundColor: "#FFFFFF",
		boxShadow: theme.palette.boxShadow.main,
		alignItems: "flex-start",
		padding: "25px",
		height: "100%",
	},
	urgent: {
		border: "solid 2px",
		borderColor: theme.palette.severity.critical,
		borderRadius: "10px",
		display: "flex",
		flexDirection: "column",
		justifyContent: "space-between",
		backgroundColor: "#FFFFFF",
		boxShadow: theme.palette.boxShadow.main,
		alignItems: "flex-start",
		padding: "24px",
		height: "100%",
	},
};

const ClassicContainer = ({ children, variant }) => {
	return <Box sx={styles[variant]}>{children}</Box>;
};

export default ClassicContainer;
