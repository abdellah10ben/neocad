import theme from "../../style/theme";
import { Box } from "@mui/material";

const styles = {
	page: {
		display: "flex",
		flexDirection: "column",
		borderRadius: 0,
		width: "100%",
		height: "100%",
		backgroundColor: theme.palette.background.main,
		overflow: "hidden",
	},
	body: {
		width: "100%",
		height: "90vh",
		borderRadius: 0,
		display: "flex",
		flexDirection: "row",
		flex: 1,
		overflow: "hidden",
	},
	module: {
		height: "100%",
		width: "100%",
		borderRadius: 0,
		padding: "20px",
		overflowY: "scroll",
		overflowX: "hidden",
		"&::-webkit-scrollbar": {
			display: "none",
		},
	},
	moduleInner: {
		height: "auto",
		marginBottom: "50px",
	},
};

const PageWrapper = ({ organism, sidebar, upperbar }) => {
	return (
		<Box sx={styles.page}>
			{upperbar}
			<Box component={"div"} sx={styles.body}>
				{sidebar}
				<Box sx={styles.module}>
					<Box sx={styles.moduleInner}>{organism}</Box>
				</Box>
			</Box>
		</Box>
	);
};

export default PageWrapper;
