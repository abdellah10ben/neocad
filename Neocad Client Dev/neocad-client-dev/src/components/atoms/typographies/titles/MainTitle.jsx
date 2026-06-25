import { Typography } from "@mui/material";
import theme from "../../../../style/theme";

const style = {
	fontWeight: "bold",
	color: theme.palette.primary.main,
	padding: "5px",
};

const MainTitle = ({ children }) => {
	return (
		<Typography variant="h4" sx={style}>
			{children}
		</Typography>
	);
};

export default MainTitle;
