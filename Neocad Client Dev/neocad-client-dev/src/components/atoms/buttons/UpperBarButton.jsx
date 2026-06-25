import { Button } from "@mui/material";
import theme from "../../../style/theme";

const styles = {
	filled: {
		padding: "13px",
		height: "2.25rem",
		backgroundColor: theme.palette.secondary.main,
		borderRadius: 1,
		color: theme.palette.primary.main,
		whiteSpace: "nowrap",
		minWidth: "auto",
		"&:hover": {
			backgroundColor: theme.palette.primary.main,
			padding: "10px",
			border: "solid 3px",
			color: theme.palette.secondary.main,
			borderColor: theme.palette.secondary.main,
		},
	},
	text: {
		minWidth: "150px",
		height: "100%",
		backgroundColor: theme.palette.primary.main,
		borderRadius: 0,
		color: theme.palette.text.main,
		"&:hover": {
			backgroundColor: theme.palette.secondary.main,
			color: theme.palette.primary.main,
		},
	},
};

const UpperBarButton = ({ open, variant, handleClick, menu, children, ...restProps }) => {
	return (
		<Button
			id={`${menu}-button`}
			type="button"
			sx={styles[variant]}
			aria-controls={open ? `${menu}` : undefined}
			aria-haspopup="true"
			aria-expanded={open ? "true" : undefined}
			onClick={handleClick}
			variant={variant}
			{...restProps}>
			{children}
		</Button>
	);
};

export default UpperBarButton;
