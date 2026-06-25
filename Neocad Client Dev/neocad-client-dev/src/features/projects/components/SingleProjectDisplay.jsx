import { useNavigate } from "react-router-dom";
import { Grid } from "@mui/material";
import ArchiveIcon from "@mui/icons-material/Archive";

import { useParams } from "react-router-dom";
import Loader from "../../../components/atoms/icons/Loader";
import FullPageHeader from "../../../layouts/containers/FullPageHeader";
import { isTodayBetweenTwoTimeStamps } from "../../../utils/date";
import ColorLabel from "../../../components/atoms/labels/ColorLabel";
import ClassicIconButton from "../../../components/atoms/buttons/IconButton";
import TextButton from "../../../components/atoms/buttons/TextButton";
import { useUserMissions } from "../../../hooks/useUserMissions";
import { DescriptionCard as ProjectDescription } from "../../../components/molecules/cards/descriptionCard/DescriptionCard";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateOneProject } from "../../../api/projectServices";
import ProjectTime from "./ProjectTime";
import ProjectUserParticipants from "./ProjectUserParticipants";
import ProjectCompanies from "./ProjectCompanies";
import { useProjectData } from "../hooks/useProjectData";

const SingleProjectDisplay = () => {
	const navigate = useNavigate();
	const queryClient = useQueryClient();
	// project id from params
	const { id: projectId } = useParams();

	// get one project data
	const { project, isLoading } = useProjectData(projectId);

	// get user missions
	const { missions } = useUserMissions();

	// update project with mutation
	const { mutate: updateProjectMutation } = useMutation({
		mutationFn: (data) => updateOneProject(data, project?._id),
		onSuccess: () => queryClient.invalidateQueries(["projects", project?._id]),
	});

	//return to dashboard
	function onClickGoToMissionsPage() {
		navigate(`/projects/${project?._id}/missions?new-mission=true`);
	}

	if (isLoading) return <Loader />;

	return (
		<>
			<FullPageHeader
				title={project?.name}
				tools={
					<>
						<ColorLabel color={isTodayBetweenTwoTimeStamps(project?.start_date, project?.end_date) ? "green" : "red"} />
						{missions?.length < 1 ? (
							<TextButton type={"button"} onClick={onClickGoToMissionsPage}>
								Ajouter votre première mission
							</TextButton>
						) : (
							<TextButton type={"button"} onClick={onClickGoToMissionsPage}>
								Ajouter une mission
							</TextButton>
						)}
						<ClassicIconButton
							icon={<ArchiveIcon />}
							size={"medium"}
							onClick={() => console.log("archivé")}
							variant={"contained"}
							type={"button"}
						/>
					</>
				}
			/>

			<Grid container direction="row" justifyContent="space-between" gap={3} sx={styles.mainContainer}>
				<Grid item xl={9} lg={8} md={12} xs={12}>
					<ProjectDescription state={project} mutation={updateProjectMutation} />
				</Grid>
				<Grid item xs lg>
					<ProjectTime project={project} mutation={updateProjectMutation} />
				</Grid>
				<Grid item xs lg={4}>
					<ProjectUserParticipants project={project} />
				</Grid>{" "}
				<Grid item xs>
					<ProjectCompanies project={project} />
				</Grid>
			</Grid>
		</>
	);
};

const styles = {
	mainContainer: {
		height: "100%",
		width: "100%",
		margin: 0,
		"& .MuiGrid-item": {
			padding: 0,
		},
	},
};

export default SingleProjectDisplay;
