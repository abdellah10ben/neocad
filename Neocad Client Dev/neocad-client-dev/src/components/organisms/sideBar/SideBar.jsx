import { Box } from "@mui/material";
import MenuSideBar from "../../../components/molecules/menus/menuSideBar/MenuSideBar";

const SideBar = () => {
	return (
		<Box component="div" sx={styles.menuBar}>
			<MenuSideBar />
		</Box>
	);
};

const styles = {
	menuBar: {
		backgroundColor: "primary.main",
		height: "100%",
		width: "150px",
		borderRadius: 0,
		display: "flex",
		flexDirection: "column",
		overflowX: "hidden",
	},
};

export default SideBar;
