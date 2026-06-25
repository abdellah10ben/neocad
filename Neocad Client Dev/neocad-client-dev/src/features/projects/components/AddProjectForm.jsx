import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { Box } from "@mui/material";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createProject } from "../../../api/projectServices";
import { useCurrentUserState } from "../../../store/currentUserStore";
import UniqueField from "../../../layouts/containers/UniqueField";
import TextInput from "../../../components/atoms/formFields/TextInput";
import FormButtons from "../../../components/molecules/forms/FormButtons";
import { useCurrentProjectState } from "../../../store/currentProjectStore";

const AddProjectForm = ({ handleClose }) => {
	const navigate = useNavigate();
	const queryClient = useQueryClient();
	const { currentUser } = useCurrentUserState();
	const { setCurrentProject } = useCurrentProjectState();
	const { mutate: createNewProjectMutation } = useMutation({
		mutationFn: (e) => createProject(e),
		onSuccess: (data) => {
			queryClient.invalidateQueries(["projects"]);
			handleClose();
			setCurrentProject(data.results);
			navigate(`/projects/${data.results._id}`);
			return toast.success("Nouveau chantier créé !");
		},
	});

	function getDefaultValues() {
		return {
			name: "",
			address: "",
		};
	}

	const defaultNewProjectValues = getDefaultValues();
	const { handleSubmit, register, reset } = useForm({
		defaultValues: defaultNewProjectValues,
	});

	const onSubmit = async (e) => {
		e.created_by = currentUser?._id;
		e.participant_users = [currentUser?._id];
		createNewProjectMutation(e);
	};

	return (
		<Box component="div" sx={styles.formContainer}>
			<UniqueField>
				<TextInput
					label="Nom du chantier"
					name="name"
					register={register}
					placeholder="Rénovation Cabinet Place Vendôme"
					id={"input-project-name"}
					required
				/>
			</UniqueField>
			<UniqueField>
				<TextInput
					label="Adresse"
					name="address"
					register={register}
					placeholder="12 Place Vendôme 75001 Paris"
					id={"input-project-name"}
				/>
			</UniqueField>
			<FormButtons onClickReset={() => reset(defaultNewProjectValues)} onClickSubmit={handleSubmit(onSubmit)} />
		</Box>
	);
};

const styles = {
	formContainer: {
		padding: "10px",
		display: "flex",
		flexDirection: "column",
		justifyContent: "space-between",
		alignContent: "center",
	},
};

export default AddProjectForm;
