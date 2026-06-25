import { Box, Modal } from "@mui/material";

const CustomModal = ({ children, open, handleClose }) => {
	return (
		<Modal
			open={open}
			onClose={handleClose}
			aria-labelledby="modal-modal-title"
			aria-describedby="modal-modal-description">
			<Box sx={style}>{children}</Box>
		</Modal>
	);
};

const style = {
	position: "absolute",
	top: "50%",
	left: "50%",
	transform: "translate(-50%, -50%)",
	bgcolor: "white",
	boxShadow: 10,
	p: 4,
	minWidth: "40%",
};

export default CustomModal;
