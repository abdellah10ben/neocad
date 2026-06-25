import { useCurrentUserState } from "../../../../store/currentUserStore";
import MenuButton from "../../../atoms/buttons/MenuButton";
import { Box } from "@mui/material";

const ProfileMenu = ({ setMenuChoice }) => {
	const { currentUser } = useCurrentUserState();
	// menu values depending on the role neocadAdmin or not
	let menuValues;
	if (currentUser?.isAdmin) {
		menuValues = [
			{
				label: "Informations Personnelles",
				value: "personal-information",
			},
			{
				label: "Préférences",
				value: "preferences",
			},
		];
	} else {
		menuValues = [
			{
				label: "Informations Personnelles",
				value: "personal-information",
			},
			{
				label: "Mon Entreprise",
				value: "company",
			},
			{
				label: "Préférences",
				value: "preferences",
			},
		];
	}
	return (
		<Box sx={style}>
			{menuValues.map((element, i) => (
				<MenuButton
					key={i}
					onClick={(e) => setMenuChoice(e.target.value)}
					value={element.value}
					child={element.label}
					variant={"profile"}
				/>
			))}
		</Box>
	);
};

const style = {
	display: "flex",
	flexDirection: "column",
	padding: "10px",
	height: "45vh",
	justifyContent: "center",
};

export default ProfileMenu;
