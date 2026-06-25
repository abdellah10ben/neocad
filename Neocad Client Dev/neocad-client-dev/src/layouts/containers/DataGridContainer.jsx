import { Box } from "@mui/material";

const style = {
	border: "solid 1px",
	borderColor: "#EDEDED",
	borderRadius: "10px",
	width: "100%",
	height: "70vh",
	backgroundColor: "#FFFFFF",
};

const DataGridContainer = ({ children }) => {
	return <Box sx={style}>{children}</Box>;
};

export default DataGridContainer;
