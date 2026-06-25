import { Box } from "@mui/material";
import { useState } from "react";
import { MyCompany, PersonalInformations, Preferences, ProfileNavigation } from "../features/userProfile";

function ProfilePage() {
	// hook to save the menu choice of the user to render right section
	const [menuChoice, setMenuChoice] = useState("personal-information");

	return (
		<>
			<Box sx={styles.pageContainer}>
				<ProfileNavigation setMenuChoice={setMenuChoice} />
				{menuChoice === "personal-information" ? <PersonalInformations /> : null}
				{menuChoice === "company" ? <MyCompany /> : null}
				{menuChoice === "preferences" ? <Preferences /> : null}
			</Box>
		</>
	);
}

const styles = {
	pageContainer: {
		display: "flex",
		flexDirection: "row",
		width: "100%",
		margin: "-20px 5px",
	},
};

export default ProfilePage;
