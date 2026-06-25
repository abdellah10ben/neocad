import { Button } from "@mui/material";
import theme from "../../../style/theme";

const style = {
	"&:hover": {
		backgroundColor: theme.palette.secondary.main,
		color: theme.palette.primary.main,
	},
	"&:focus": {
		backgroundColor: theme.palette.secondary.main,
		color: theme.palette.primary.main,
	},
};

const TextButton = ({ children, onClick, value, type, disabled, size }) => {
	return (
		<Button sx={style} variant="contained" type={type} value={value} onClick={onClick} disabled={disabled} size={size}>
			{children}
		</Button>
	);
};

export default TextButton;
