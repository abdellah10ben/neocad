import { Box } from "@mui/material";

const UniqueField = ({ children }) => {
	return <Box sx={style}>{children}</Box>;
};

const style = {
	width: "100%",
	padding: "5px",
};

export default UniqueField;
