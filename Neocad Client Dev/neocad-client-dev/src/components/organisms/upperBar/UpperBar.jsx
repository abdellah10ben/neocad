import { Box } from "@mui/material";
import { NavLink } from "react-router-dom";
import UserSettingsMenu from "../../molecules/menus/userSettingsMenu/UserSettingsMenu";
import NeocadLogo from "../../atoms/icons/NeocadLogo";
import theme from "../../../style/theme";

const MAIN_LINKS = [
	{
		to: "/projects",
		label: "Chantiers",
	},
	{
		to: "/ecosystem",
		label: "Ecosysteme",
	},
	{
		to: "/settings",
		label: "Paramètres",
	},
];

const UpperBar = () => {
	return (
		<Box sx={styles.mainContainer}>
			<Box sx={styles.innerContainer}>
				<Box sx={styles.logoContainer}>
					<NeocadLogo />
				</Box>

				<Box sx={styles.mainLinks}>
					{MAIN_LINKS.map((link, idx) => (
						<NavLink
							style={({ isActive }) => ({
								...styles.mainLink,
								color: isActive ? theme.palette.secondary.main : "white",
							})}
							to={link.to}
							key={`${link.label}-${idx}`}>
							{link.label}
						</NavLink>
					))}
				</Box>

				<Box sx={styles.tool}>
					<UserSettingsMenu />
				</Box>
			</Box>
		</Box>
	);
};

const styles = {
	mainContainer: {
		backgroundColor: "primary.main",
		height: "60px",
		maxHeight: "60px",
		overflowX: "hidden",
		width: "100%",
	},
	innerContainer: {
		display: "flex",
		alignItems: "center",
		justifyContent: "space-between",
		px: "15px",
		height: "100%",
	},
	mainLinks: {
		flexGrow: 999,
		flexShrink: "0",
		display: "flex",
		justifyContent: "center",
		alignItems: "center",
		gap: "20px",
		fontWeight: "Medium",
		fontSize: 16,
	},
	mainLink: {
		textDecoration: "none",
	},
	logoContainer: {
		flexBasis: "180px",
	},
	tool: {
		flexBasis: "180px",
	},
};

export default UpperBar;
