import { Box } from "@mui/material";
import Annotation from "../../components/atoms/typographies/Annotation";
import FormTitle from "../../components/atoms/typographies/titles/FormTitle";
import ClassicContainer from "./ClassicContainer";

const ChartContainer = ({ title, chart, annotation }) => {
	return (
		<ClassicContainer variant={"classic"}>
			<Box component="div" sx={styles.mainContainer}>
				<FormTitle>{title}</FormTitle>
				<Box component="div" sx={styles.bodyContainer}>
					{chart}
				</Box>
			</Box>
			{annotation ? <Annotation child={annotation} /> : null}
		</ClassicContainer>
	);
};

const styles = {
	mainContainer: {
		display: "flex",
		flexDirection: "column",
		justifyContent: "space-between",
		width: "100%",
		height: "auto",
	},
	bodyContainer: {
		display: "flex",
		justifyContent: "center",
		height: "280px",
		paddingTop: "10px",
	},
};

export default ChartContainer;
