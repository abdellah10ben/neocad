import { Button } from "@mui/material";
import ModeEditIcon from "@mui/icons-material/ModeEdit";
import theme from "../../../style/theme";

const style = {
	minWidth: "20px",
	width: "40px",
	height: "40px",
	padding: "5px",
	"&:hover": {
		backgroundColor: theme.palette.secondary.main,
		color: theme.palette.primary.main,
	},
};

const EditButton = ({ onClick }) => {
	return (
		<Button onClick={onClick} variant="contained" sx={style}>
			<ModeEditIcon />
		</Button>
	);
};

export default EditButton;
