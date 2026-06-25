import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ModeEditIcon from "@mui/icons-material/ModeEdit";
import { Box, ButtonGroup, Divider, MenuItem } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useCurrentProjectState } from "../../../../store/currentProjectStore";
import { useUserProjects } from "../../../../hooks/useUserProjects";

import ContainedMenu from "../../../../layouts/containers/ContainedMenu";
import UpperBarButton from "../../../atoms/buttons/UpperBarButton";

const ProjectSelect = () => {
	// current project state
	const { currentProject, setCurrentProject } = useCurrentProjectState();

	// get the projects of the user
	const { projects: projectList, isLoading } = useUserProjects();

	//navigation hook
	const navigate = useNavigate();

	//menu anchor
	const [anchorElMenu, setAnchorElMenu] = useState(null);
	const openMenu = Boolean(anchorElMenu);
	//handle event to open and close the menu
	const handleClickMenu = (event) => {
		setAnchorElMenu(event.currentTarget);
	};
	const handleCloseMenu = () => {
		setAnchorElMenu(null);
	};
	//define the menuItems by labels and with a function linked to it
	function getMenuItems(projects) {
		let res = [];

		if (!projects) {
			return res;
		}
		for (let i = 0; i < projects.length; i++) {
			let project = {
				label: projects[i].name,
				onClick: () => {
					setCurrentProject(projects[i]);
					handleCloseMenu();
					navigate(`/projects/${projects[i]?._id}/dashboard`);
				},
			};
			res.unshift(project);
		}
		return res;
	}
	const menuItems = projectList ? getMenuItems(projectList) : [];

	function onClickGoToProjectsPage() {
		navigate(`/projects/${currentProject?._id}`);
	}

	if (isLoading) return <div>Loading...</div>;

	return (
		<>
			<ButtonGroup>
				<UpperBarButton menu="projects-menu" handleClick={handleClickMenu} open={openMenu} variant="filled">
					{currentProject?.name ? (
						<>
							<Box sx={{ display: "flex", alignItems: "center", gap: "15px" }}>
								{currentProject?.name} <KeyboardArrowDownIcon fontSize="small" />
							</Box>
						</>
					) : (
						<p>Ajouter votre premier chantier</p>
					)}
				</UpperBarButton>
				{currentProject && (
					<>
						<Divider sx={{ width: "2px" }} />
						<UpperBarButton menu="projects-menu" handleClick={onClickGoToProjectsPage} variant="filled">
							<ModeEditIcon fontSize="small" titleAccess="modifier le projet" />
						</UpperBarButton>
					</>
				)}
			</ButtonGroup>
			<ContainedMenu menuId="projects-menu" open={openMenu} handleClose={handleCloseMenu} anchorEl={anchorElMenu}>
				{menuItems.map((element, i) => (
					<MenuItem key={i} onClick={element.onClick}>
						{element.label}
					</MenuItem>
				))}
			</ContainedMenu>
		</>
	);
};

export default ProjectSelect;
