import { Box } from "@mui/material";
import ReturnButton from "../../components/atoms/buttons/ReturnButton";
import ModuleTitle from "../../components/atoms/typographies/titles/ModuleTitle";
import theme from "../../style/theme";

function FullPageHeader({ title, withReturn, tools }) {
	return (
		<Box sx={styles.headerWrapper}>
			<Box sx={styles.titleReturn}>
				{withReturn ? <ReturnButton to={withReturn} /> : null}
				<ModuleTitle child={title} />
			</Box>
			{tools ? <Box sx={styles.toolbox}>{tools}</Box> : null}
		</Box>
	);
}

const styles = {
	headerWrapper: {
		border: "solid 1px",
		borderColor: "#EDEDED",
		borderRadius: "10px",
		width: "100%",
		height: "70px",
		display: "flex",
		flexDirection: "row",
		justifyContent: "space-between",
		paddingInline: "15px",
		marginBottom: "20px",
		backgroundColor: "#FFFFFF",
		boxShadow: theme.palette.boxShadow.main,
	},
	titleReturn: {
		display: "flex",
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		gap: "15px",
	},
	tool: {
		display: "flex",
		flexDirection: "row",
		justifyContent: "flex-start",
		alignItems: "center",
		width: "60px",
	},
	toolbox: {
		display: "flex",
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		padding: "15px",
		gap: "2rem",
	},
};

export default FullPageHeader;
