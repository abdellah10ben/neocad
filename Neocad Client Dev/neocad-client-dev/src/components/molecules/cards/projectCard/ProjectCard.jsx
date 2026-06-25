import { useNavigate } from "react-router-dom";
import { useMemo } from "react";
import { truncate } from "../../../../utils/dataFormat";
import { getDateFromTimeStamps } from "../../../../utils/date";
import { Box } from "@mui/material";
import Description from "../../../atoms/typographies/Description";
import Subtitle from "../../../atoms/typographies/Subtitle";
import Annotation from "../../../atoms/typographies/Annotation";
import EditButton from "../../../atoms/buttons/EditButton";
import theme from "../../../../style/theme";
import { useCurrentProjectState } from "../../../../store/currentProjectStore";

const ProjectCard = ({ project }) => {
	const { setCurrentProject } = useCurrentProjectState();
	const navigate = useNavigate();
	const formattedProjectData = (project) => {
		return {
			...project,
			description: project.description ? truncate(project.description, 100) : "",
			createdAt: getDateFromTimeStamps(project.createdAt),
		};
	};
	const formattedData = useMemo(() => formattedProjectData(project), [project]);

	function onClickGoToProjectDashboard() {
		setCurrentProject(project);
		navigate(`/projects/${project._id}/dashboard`);
	}
	function onClickGoToProjectPage() {
		setCurrentProject(project);
		navigate(`/projects/${project._id}`);
	}

	return (
		<Box sx={styles.cardContainer}>
			<Box sx={styles.cardHeader}>
				<Box sx={styles.title} onClick={onClickGoToProjectDashboard}>
					{formattedData.name && <Subtitle child={formattedData.name} />}
				</Box>
				<EditButton onClick={onClickGoToProjectPage} />
			</Box>
			<Box sx={styles.cardDescription}>
				{formattedData.description && <Description child={formattedData.description} />}
			</Box>
			<Box sx={styles.cardCreatedAt}>{formattedData.createdAt && <Annotation child={formattedData.createdAt} />}</Box>
		</Box>
	);
};

const styles = {
	cardContainer: {
		border: "solid 1px",
		borderColor: theme.palette.border.main,
		borderRadius: "10px",
		padding: "20px",
		minHeight: "220px",
		display: "flex",
		flexDirection: "column",
		gap: "10px",
		backgroundColor: "#FFFFFF",
		boxShadow: theme.palette.boxShadow.main,
	},
	cardHeader: {
		display: "flex",
		flexDirection: "row",
		justifyContent: "space-between",
	},
	title: {
		cursor: "pointer",
		textDecoration: "underline",
	},
	cardDescription: {
		maxWidth: "90%",
	},
	cardCreatedAt: {
		marginTop: "auto",
	},
};

export default ProjectCard;
