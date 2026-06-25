import { Box, Drawer } from "@mui/material";

import SideBarNavigation from "./SideBarNavigation";

const DRAWER_WIDTH = 200;

function SideBarDrawer({ openDrawer }) {
	return (
		<Box
			component="nav"
			sx={{
				zIndex: 1300,
				minWidth: openDrawer ? DRAWER_WIDTH : 0,
				marginTop: "60px",
				transition: "min-width 0.3s ease-in-out",
			}}>
			<Drawer
				variant="permanent"
				anchor="left"
				ModalProps={{ keepMounted: true }}
				sx={{
					"& .MuiDrawer-paper": {
						width: openDrawer ? DRAWER_WIDTH : 0,
						bgcolor: (theme) => theme.palette.primary.main,
						marginTop: "60px",
						transition: "width 0.3s ease-in-out",
					},
				}}>
				<SideBarNavigation />
			</Drawer>
		</Box>
	);
}

export default SideBarDrawer;
