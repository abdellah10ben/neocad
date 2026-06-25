import { Box } from "@mui/material";
import theme from "../../../style/theme";

const style = {
	width: "30px",
	height: "30px",
	border: "solid 1px",
	borderColor: theme.palette.border.main,
	borderRadius: "50%",
};

const ColorLabel = ({ color }) => {
	return <Box sx={style} backgroundColor={color} />;
};

export default ColorLabel;
