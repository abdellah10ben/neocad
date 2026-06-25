import { Box, IconButton, Stack } from "@mui/material";
import NeocadLogo from "./atoms/icons/NeocadLogo";
import ProjectSelect from "./molecules/menus/projectSelect/ProjectSelect";
import UserSettingsMenu from "./molecules/menus/userSettingsMenu/UserSettingsMenu";
import MenuIcon from "@mui/icons-material/Menu";

function TopBar({ openDrawer, handleToggleDrawer }) {
	return (
		<Box
			component="header"
			position="fixed"
			top="0"
			right="0"
			left="0"
			sx={{
				zIndex: (theme) => theme.zIndex.drawer + 1,
				px: "15px",
				bgcolor: (theme) => theme.palette.primary.main,
				boxShadow: "0 2px 10px rgba(0, 0, 0, 0.15)",
			}}>
			<Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "60px" }}>
				<Stack
					direction="row"
					spacing={openDrawer ? 22 : 2}
					alignItems="center"
					sx={{ "& > div": { transition: "margin 0.3s ease" } }}>
					<NeocadLogo />
					<Stack direction="row" spacing={2} alignItems="center">
						<IconButton aria-label="open drawer" onClick={handleToggleDrawer} sx={{ color: "whitesmoke" }}>
							<MenuIcon fontSize="large" />
						</IconButton>
						<ProjectSelect />
					</Stack>
				</Stack>
				<Box>
					<UserSettingsMenu />
				</Box>
			</Box>
		</Box>
	);
}

export default TopBar;
