import { Link } from "@mui/material";
import { useState } from "react";
import CustomModal from "../../../layouts/containers/CustomModal";
import theme from "../../../style/theme";

const style = {
	padding: "5px",
	color: theme.palette.primary.main,
};

const DetailsLink = ({ children, modal }) => {
	const [openPopOver, setOpenPopOver] = useState(false);
	const handleOpenPopOver = () => setOpenPopOver(true);
	const handleClosePopOver = () => setOpenPopOver(false);
	return (
		<>
			<Link component="button" variant="body2" onClick={handleOpenPopOver} color="inherit" underline="hover" sx={style}>
				{children}
			</Link>
			<CustomModal handleClose={handleClosePopOver} open={openPopOver}>
				{modal}
			</CustomModal>
		</>
	);
};

export default DetailsLink;
