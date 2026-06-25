import { Box } from "@mui/material";

const style = {
	width: "100%",
	margin: "0 auto",
	padding: "20px",
	backgroundColor: "#F5F5F5",
	height: "calc(100% - 60px)",
	overflowX: "hidden",
	overflowY: "scroll",
};

const FullPageWrapper = ({ children }) => {
	return <Box sx={style}>{children}</Box>;
};

export default FullPageWrapper;
