import UserSettingsMenuView from "./UserSettingsMenu.View";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";

import { useCurrentProjectState } from "../../../../store/currentProjectStore";
import { useCurrentUserState } from "../../../../store/currentUserStore";
import { logoutUser } from "../../../../api/authServices";

const UserSettingsMenu = () => {
	const { currentUser, setLoggedOut } = useCurrentUserState();
	const { resetCurrentProject } = useCurrentProjectState();
	const { mutate: logoutMutation } = useMutation({
		mutationFn: () => logoutUser(currentUser._id),
		onSuccess: () => {
			setLoggedOut();
			resetCurrentProject();
			navigate(`/auth/login`);
		},
	});

	//navigation hook
	const navigate = useNavigate();

	//navigate to profile page when triggered
	const onClickGoToProfile = () => {
		navigate(`/profile`);
	};

	//logout when triggered and navigate to log in portal
	const onLogout = async () => {
		logoutMutation();
	};

	//define the menuItems by function linked to it and label
	const menuItems = [
		{
			label: "Mon Profil",
			onClick: () => onClickGoToProfile(),
		},
		{
			label: "Se déconnecter",
			onClick: () => onLogout(),
		},
	];
	return <UserSettingsMenuView child={currentUser} menuItems={menuItems} />;
};

export default UserSettingsMenu;
