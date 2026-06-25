import React from "react";
import { Outlet } from "react-router-dom";
import SideBar from "../components/organisms/sideBar/SideBar";
import UpperBar from "../components/organisms/upperBar/UpperBar";
import PageWrapper from "./wrappers/PageWrapper";

function ProjectLayout() {
	return (
		<>
			<PageWrapper upperbar={<UpperBar withProjectsSelect />} sidebar={<SideBar />} organism={<Outlet />} />
		</>
	);
}

export default ProjectLayout;
