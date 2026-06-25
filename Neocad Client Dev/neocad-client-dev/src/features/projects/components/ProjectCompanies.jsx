import ProjectCompaniesView from "./ProjectCompanies.View";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { addOneExistingCompanyToProject } from "../../../api/projectServices";
import { useToggle } from "../../../hooks/useToggle";
import { useAllCompanies } from "../../../hooks/useAllCompanies";
import Loader from "../../../components/atoms/icons/Loader";

const ProjectCompanies = ({ project }) => {

	// calls the functions of react hook form
	const { handleSubmit, register } = useForm();
	// hook for the popover and function to open and close it
	const [open, setIsOpen] = useToggle(false);

	// queryClient
	const queryClient = useQueryClient();

	// get all companies
	const { companies: companiesList, isLoading } = useAllCompanies();

	const { mutate: addCompanyToProjectMutation } = useMutation({
		mutationFn: (data) => addOneExistingCompanyToProject(data, project?._id),
		onSuccess: () => queryClient.invalidateQueries(["projects", project?._id]),
	});

	//add new participant to the project when triggered and update it, close the popover
	const onSubmit = async (e) => {
		try {
			addCompanyToProjectMutation(e.participant);
			setIsOpen();
			return toast.success("Entreprise ajoutée.");
		} catch (e) {
			console.error(e);
		}
	};

	if (isLoading) return <Loader />;

	return (
		<ProjectCompaniesView
			project={project}
			handleSubmit={handleSubmit}
			register={register}
			onSubmit={onSubmit}
			companiesList={companiesList}
			open={open}
			handleClose={setIsOpen}
			handleOpen={setIsOpen}
		/>
	);
};

export default ProjectCompanies;
