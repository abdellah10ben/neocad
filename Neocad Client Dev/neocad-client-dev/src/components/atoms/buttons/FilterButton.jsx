import { FilterAlt } from "@mui/icons-material";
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

const FilterButton = ({ onClick, withLabel = "" }) => {
	return (
		<Button onClick={onClick} variant="contained" sx={style}>
			{withLabel && withLabel}
			<FilterAlt style={{ marginLeft: `${withLabel ? "5px" : 0}` }} />
		</Button>
	);
};

export default FilterButton;
