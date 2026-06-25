import AddIcon from "@mui/icons-material/Add";
import { Button } from "@mui/material";
import theme from "../../../style/theme";

const style = {
	minWidth: "20px",
	padding: "5px 10px",
	"&:hover": {
		backgroundColor: theme.palette.secondary.main,
		color: theme.palette.primary.main,
	},
};

const AddButton = ({ onClick, withLabel = "" }) => {
	return (
		<Button onClick={onClick} variant="contained" sx={style}>
			{withLabel && withLabel}
			<AddIcon style={{ marginLeft: `${withLabel ? "5px" : 0}` }} />
		</Button>
	);
};

export default AddButton;
