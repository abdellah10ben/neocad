import CollaboratorFormView from "./CollaboratorForm.View";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { generatePassword } from "../../../utils/generatePassword";
import { useCurrentUserState } from "../../../store/currentUserStore";
import { addNewUser } from "../../../api/userServices";
import { useUserRoles } from "../../../hooks/useUserRoles";

//TODO find a more secure way to transfer password to new user

const CollaboratorForm = ({ handleClose }) => {
	const { currentUser } = useCurrentUserState();

	// hook for the user roles
	const { userRoles } = useUserRoles();

	const queryClient = useQueryClient();
	const { mutate: addNewCollaboratorMutation } = useMutation({
		mutationFn: (data) => addNewUser(data),
		onSuccess: () => {
			queryClient.invalidateQueries(["users"]);
			handleClose();
			return toast.success("Nouveau collaborateur créé !");
		},
	});

	//get default values based on api different user roles available
	function getDefaultValues() {
		//const entries = new Map([modules.map(el => [el.name, false])])
		//const obj = Object.fromEntries(entries)
		return {
			lastname: "",
			firstname: "",
			email: "",
			role: userRoles?.[0]?._id,
			//...obj
		};
	}
	const defaultNewCollaboratorValues = getDefaultValues(currentUser?.access);
	//call methods from react hook form, assign default values in the form from the hook
	const { handleSubmit, register, reset } = useForm({
		defaultValues: defaultNewCollaboratorValues,
	});
	//reformat the data obtained in the form, roles become an array of string
	function formatPostRequest(e) {
		let formatted = {
			lastname: e.lastname,
			firstname: e.firstname,
			email: e.email,
			role: e.role,
			access: [],
		};
		currentUser?.access.forEach((element) => (e[element.name] ? formatted.access.push(element._id) : null));
		return formatted;
	}

	//trigger a post request to the api
	const onSubmit = async (e) => {
		const formattedData = formatPostRequest(e);
		formattedData.password = generatePassword();
		formattedData.company = currentUser?.company._id;
		formattedData.role_title = userRoles?.find((role) => role._id === formattedData.role).name;

		addNewCollaboratorMutation(formattedData);
	};
	return (
		<CollaboratorFormView
			userRoles={userRoles}
			onSubmit={onSubmit}
			register={register}
			handleSubmit={handleSubmit}
			reset={reset}
			defaultNewCollaboratorValues={defaultNewCollaboratorValues}
		/>
	);
};

export default CollaboratorForm;
