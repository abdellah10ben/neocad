import { Box } from "@mui/material";
import ClassicContainer from "../../../layouts/containers/ClassicContainer";
import AddButton from "../../../components/atoms/buttons/AddButton";
import CardHeader from "../../../layouts/containers/CardHeader";
import Description from "../../../components/atoms/typographies/Description";
import FormHeader from "../../../components/molecules/forms/FormHeader";
import SelectFormField from "../../../components/atoms/formFields/Select";
import TextButton from "../../../components/atoms/buttons/TextButton";
import CustomModal from "../../../layouts/containers/CustomModal";
import { getNonParticipating } from "../../../utils/dataFormat";

const ProjectUserParticipantsView = ({
	project,
	register,
	handleSubmit,
	onSubmit,
	usersList,
	handleClose,
	open,
	handleOpen,
}) => {
	//display only the users that aren't already in the project
	const availableUsersList = getNonParticipating(usersList, project.participant_users);
	return (
		<>
			<ClassicContainer variant="classic">
				<CardHeader title={"Participants"} tool={<AddButton onClick={handleOpen} />} />
				<br />
				<Box sx={styles.card}>
					{project?.participant_users.length > 0 ? (
						project?.participant_users?.map((user) => (
							<Description key={user._id} child={`- ${user.firstname} ${user.lastname} - ${user.email}`} />
						))
					) : (
						<Description child={"Pas de participant"} />
					)}
				</Box>
			</ClassicContainer>
			<CustomModal open={open} handleClose={handleClose}>
				{availableUsersList[0] ? (
					<Box sx={styles.form}>
						<FormHeader title={"Ajouter une collaborateur au projet"} handleClose={handleClose} />
						<SelectFormField
							name={"participant"}
							register={register}
							label={"Choisissez un collaborateur de votre écosystème"}
							listItems={availableUsersList}
							required
						/>
						<TextButton onClick={handleSubmit(onSubmit)}>Valider</TextButton>
					</Box>
				) : (
					<p>Tous les collaborateurs de votre écosystème sont déjà référencés dans ce chantier</p>
				)}
			</CustomModal>
		</>
	);
};

const styles = {
	card: {
		minWidth: "300px",
		height: "100%",
		marginTop: "auto",
		display: "flex",
		justifyContent: "flex-start",
		flexDirection: "column",
	},
	form: {
		height: "180px",
		display: "flex",
		flexDirection: "column",
		justifyContent: "space-between",
		alignItems: "center",
	},
};

export default ProjectUserParticipantsView;
