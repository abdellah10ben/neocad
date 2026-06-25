import { Box } from "@mui/material";
import Logo from "../../../assets/NeocadLogo.png";
import { Link } from "react-router-dom";

const style = {
	cursor: "pointer",
	height: "36px",
	width: "36px",
};
const NeocadLogo = () => {
	return (
		<Link to="/projects" style={{ maxHeight: "36px" }}>
			<Box component={"img"} alt="neocad-logo" src={Logo} sx={style} />
		</Link>
	);
};

export default NeocadLogo;
