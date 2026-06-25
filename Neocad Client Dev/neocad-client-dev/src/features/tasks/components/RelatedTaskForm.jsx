import { addRelatedTask } from "../../../api/taskServices";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { Box } from "@mui/material";
import { toast } from "react-toastify";
import { useTasksOfOneMissionData } from "../hooks/useTasksOfOneMissionData";
import Loader from "../../../components/atoms/icons/Loader";
import UniqueField from "../../../layouts/containers/UniqueField";
import SelectFormField from "../../../components/atoms/formFields/Select";
import { getNonParticipating } from "../../../utils/dataFormat";
import TextButton from "../../../components/atoms/buttons/TextButton";

const RelatedTaskForm = ({ task, handleClose }) => {
	const { handleSubmit, register } = useForm();

	const { tasks, isLoading } = useTasksOfOneMissionData(task.mission_id._id);

	const queryClient = useQueryClient();

	const { mutate } = useMutation({
		mutationFn: (data) => addRelatedTask(data, task?._id),
		onSuccess: () => queryClient.invalidateQueries(["tasks", task?._id]),
	});

	const onSubmit = async (e) => {
		try {
			mutate(e.related_tasks);
			handleClose();
			return toast.success("Les tâches ont été associées !");
		} catch (error) {
			return error;
		}
	};
	if (isLoading) {
		return <Loader />;
	}
	return (
		<>
			<UniqueField>
				<SelectFormField
					register={register}
					listItems={getNonParticipating(tasks, task.related_tasks)}
					defaultValue={""}
					label={"Tâche associée"}
					name={"related_tasks"}
				/>
			</UniqueField>
			<br />
			<Box component="div" sx={styles.button}>
				<TextButton onClick={handleSubmit(onSubmit)} type={"button"}>
					Valider
				</TextButton>
			</Box>
		</>
	);
};

const styles = {
	button: {
		display: "flex",
		width: "100%",
		justifyContent: "center",
	},
};

export default RelatedTaskForm;
