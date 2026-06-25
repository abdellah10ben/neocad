import ProjectUserParticipantsView from "./ProjectUserParticipants.View";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { addOneExistingUserToProject } from "../../../api/projectServices";
import { useToggle } from "../../../hooks/useToggle";
import Loader from "../../../components/atoms/icons/Loader";
import { useAllUsers } from "../../../hooks/useAllUsers";

const ProjectUserParticipants = ({ project }) => {
	// react hook form functions to handle submit and retrieve new values
	const { handleSubmit, register } = useForm();
	// hook for the popover and function to open and close it
	const [open, setIsOpen] = useToggle(false);

	// queryClient
	const queryClient = useQueryClient();

	// get all users
	const { users: usersList, isLoading } = useAllUsers();

	// add new user to project mutation
	const { mutate: addUserToProjectMutation } = useMutation({
		mutationFn: (data) => addOneExistingUserToProject(data, project?._id),
		onSuccess: () => queryClient.invalidateQueries(["projects", project?._id]),
	});

	// update the project with new user on trigger, close the popover
	const onSubmit = async (e) => {
		try {
			addUserToProjectMutation(e.participant);
			setIsOpen();
			return toast.success("Collaborateur ajouté.");
		} catch (e) {
			console.error(e);
		}
	};

	if (isLoading) return <Loader />;

	return (
		<ProjectUserParticipantsView
			project={project}
			handleSubmit={handleSubmit}
			register={register}
			onSubmit={onSubmit}
			usersList={usersList}
			open={open}
			handleClose={setIsOpen}
			handleOpen={setIsOpen}
		/>
	);
};

export default ProjectUserParticipants;
