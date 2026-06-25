import ImageAvatar from "../../../atoms/icons/ImageAvatar";
import { getDateFromTimeStamps } from "../../../../utils/date";
import Subtitle from "../../../atoms/typographies/Subtitle";
import { Box } from "@mui/material";
import Loader from "../../../atoms/icons/Loader";
import { useCurrentUserState } from "../../../../store/currentUserStore";

const ProfileAvatarInfos = () => {
	const { currentUser } = useCurrentUserState();

	if (!currentUser) return <Loader />;

	let date;
	if (currentUser.createdAt) {
		date = getDateFromTimeStamps(currentUser.createdAt);
	}
	return (
		<Box sx={styles.profileContainer}>
			<Box sx={styles.avatarHolder}>
				<ImageAvatar />
				{!currentUser.firstname ? (
					<Loader />
				) : (
					<>
						<Subtitle
							child={currentUser?.name ? currentUser?.name : `${currentUser?.firstname} ${currentUser?.lastname}`}
						/>
						<p>{`Profil créé le ${date}`}</p>
					</>
				)}
			</Box>
		</Box>
	);
};

const styles = {
	profileContainer: {
		height: "45vh",
	},
	avatarHolder: {
		display: "flex",
		justifyContent: "flex-end",
		alignItems: "center",
		flexDirection: "column",
		height: "100%",
	},
};

export default ProfileAvatarInfos;
