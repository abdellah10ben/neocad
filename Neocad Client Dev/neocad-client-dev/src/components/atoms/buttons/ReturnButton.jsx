import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import { Box, IconButton, Typography } from "@mui/material";
import { Link } from "react-router-dom";

const styles = {
	buttonWrapper: {
		display: "flex",
		alignItems: "center",
	},
	button: {
		margin: "5px",
		maxWidth: "50px",
	},
	typo: {
		fontWeight: "medium",
		fontSize: "1rem",
	},
};

const ReturnButton = ({ to, withText = "" }) => {
	return (
		<Box sx={styles.buttonWrapper}>
			<Link to={to}>
				<IconButton sx={styles.button}>
					<ArrowBackIosIcon color="primary" />
				</IconButton>
			</Link>
			{withText && (
				<Typography sx={styles.typo} variant="h6">
					{withText}
				</Typography>
			)}
		</Box>
	);
};
export default ReturnButton;
