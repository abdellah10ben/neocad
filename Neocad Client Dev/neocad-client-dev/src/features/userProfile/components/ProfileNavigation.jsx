import { Box } from "@mui/material";
import ReturnButton from "../../../components/atoms/buttons/ReturnButton";
import ProfileAvatarInfos from "../../../components/molecules/menus/profileAvatarInfos/ProfileAvatarInfos";
import ProfileMenu from "../../../components/molecules/menus/profileMenu/ProfileMenu";

const ProfileNavigation = ({ setMenuChoice }) => {
	return (
		<Box sx={style}>
			<ReturnButton to="/projects" withText="Chantiers" />
			<ProfileAvatarInfos />
			<ProfileMenu setMenuChoice={setMenuChoice} />
		</Box>
	);
};

const style = {
	display: "flex",
	flexDirection: "column",
	justifyContent: "center",
	boxShadow: "3px 0px 0px lightgrey",
	height: "90vh",
	width: "35%",
};

export default ProfileNavigation;
