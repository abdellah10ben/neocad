import { Grid } from "@mui/material";
import { useState } from "react";
import AddButton from "../../../components/atoms/buttons/AddButton";
import ProjectCard from "../../../components/molecules/cards/projectCard/ProjectCard";
import DataGrid from "../../../components/molecules/dataGrid/DataGrid";
import SwitchMosaicRowsButtons from "../../../components/molecules/tools/SwitchMosaicRowsButtons";
import { useToggle } from "../../../hooks/useToggle";
import CustomModal from "../../../layouts/containers/CustomModal";
import DataGridContainer from "../../../layouts/containers/DataGridContainer";
import FullPageHeader from "../../../layouts/containers/FullPageHeader";
import CardsDisplayWrapper from "../../../layouts/wrappers/CardsDisplayWrapper";
import { useUserProjects } from "../../../hooks/useUserProjects";
import FormHeader from "../../../components/molecules/forms/FormHeader";
import AddProjectForm from "./AddProjectForm";

function ProjectsDisplay() {
	//handle mosaic or row view
	const [mosaicView, setMosaicView] = useState(true);
	// useToggle hook
	const [open, setOpen] = useToggle(false);

	const { projects, isLoading } = useUserProjects();

	return (
		<>
			<FullPageHeader
				title={"Mes Chantiers"}
				tools={
					<>
						<SwitchMosaicRowsButtons setMosaicView={setMosaicView} mosaicView={mosaicView} />
						<AddButton withLabel="Nouveau chantier" onClick={setOpen} />
					</>
				}
			/>
			{isLoading ? (
				<h1>Loading...</h1>
			) : mosaicView ? (
				<CardsDisplayWrapper
					cards={projects?.map((project) => (
						<Grid item key={project._id}>
							<ProjectCard project={project} />
						</Grid>
					))}
					numberPerRow={3}
				/>
			) : (
				<DataGridContainer>
					<DataGrid module={"projects"} dataList={projects} />
				</DataGridContainer>
			)}

			{/* Modal */}
			<CustomModal handleClose={setOpen} open={open}>
				<FormHeader title={"Ajouter un chantier"} handleClose={setOpen} />
				<AddProjectForm handleClose={setOpen} />
			</CustomModal>
		</>
	);
}

export default ProjectsDisplay;
