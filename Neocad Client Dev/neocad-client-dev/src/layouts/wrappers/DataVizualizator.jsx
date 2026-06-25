import { Box } from "@mui/material";
import theme from "../../style/theme";

const styles = {
	mainContainer: {
		backgroundColor: "#FFFFFF",
		boxShadow: theme.palette.boxShadow.main,
		border: "solid 1px",
		borderColor: "#EDEDED",
		borderRadius: "10px",
		padding: "5px",
		marginTop: "20px",
	},
	headerContainer: {
		display: "flex",
		flexDirection: "row",
		justifyContent: "space-between",
	},
	dataGridContainer: {
		height: "78vh",
		padding: "0px 10px 0px",
	},
};

const DataVizualizator = ({ header, dataGrid, isDataLoading }) => {
	return (
		<Box sx={styles.mainContainer}>
			{isDataLoading ? (
				<div>Loading...</div>
			) : (
				<>
					<Box sx={styles.headerContainer}>{header}</Box>
					<Box sx={styles.dataGridContainer}>{dataGrid}</Box>
				</>
			)}
		</Box>
	);
};

export default DataVizualizator;
