import { Button } from "@mui/material";
import theme from "../../../style/theme";

const styles = {
	button: {
		minWidth: "20px",
		padding: "5px",
		color: "white",
		backgroundColor: theme.palette.primary.main,
		"&:hover": {
			backgroundColor: theme.palette.secondary.main,
			color: theme.palette.primary.main,
		},
	},
	focus: {
		minWidth: "20px",
		padding: "5px",
		backgroundColor: theme.palette.secondary.main,
		color: theme.palette.primary.main,
	},
};

const ClassicIconButton = ({ icon, variant, onClick, type, size, focus }) => {
	return (
		<Button size={size} sx={focus ? styles.focus : styles.button} variant={variant} type={type} onClick={onClick}>
			{icon}
		</Button>
	);
};

export default ClassicIconButton;
