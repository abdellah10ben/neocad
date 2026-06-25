import { Box } from "@mui/material";
import { Outlet, useParams } from "react-router-dom";
import TopBar from "../components/TopBar";
import SideBarDrawer from "../components/SideBarDrawer";
import { useGlobalStore } from "../store/globalStore";
import { useCurrentProjectState } from "../store/currentProjectStore";
import { useProjectData } from "../features/projects/hooks/useProjectData";
import { useEffect } from "react";

function MainLayout() {
	const { isSidebarOpen, toggleSidebar } = useGlobalStore();
	const { id: projectId } = useParams();
	const { currentProject, setCurrentProject } = useCurrentProjectState();
	const { project } = useProjectData(projectId);

	useEffect(() => {
		if (
			project &&
			(currentProject?._id !== project._id ||
				!currentProject?.participant_users?.length ||
				!currentProject?.participant_companies?.length)
		) {
			setCurrentProject(project);
		}
	}, [
		currentProject?._id,
		currentProject?.participant_companies?.length,
		currentProject?.participant_users?.length,
		project,
		setCurrentProject,
	]);

	const handleToggleDrawer = () => {
		// set global drawer state
		toggleSidebar();
	};
	return (
		<Box sx={{ display: "flex", width: "100%", minHeight: "100vh", alignContent: "stretch" }}>
			{/* SIDEBAR */}
			<SideBarDrawer openDrawer={isSidebarOpen} />
			{/* APPBAR && CONTENT */}
			<Box
				component="main"
				sx={{
					flexGrow: 1,
					maxWidth: "100%",
					overflowX: "hidden",
					backgroundColor: (theme) => theme.palette.background.main,
				}}>
				<TopBar openDrawer={isSidebarOpen} handleToggleDrawer={handleToggleDrawer} />
				{/* BREADCRUMBS */}
				{/* CONTENT */}
				<Box sx={{ p: "25px", pb: "50px", mt: "60px" }}>
					<Outlet />
				</Box>
			</Box>
		</Box>
	);
}

export default MainLayout;
