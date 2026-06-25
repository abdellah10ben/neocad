import { useState } from "react";
import { useForm } from "react-hook-form";
import { Box } from "@mui/material";
import ModeIcon from "@mui/icons-material/Mode";
import { toast } from "react-toastify";
import theme from "../../../style/theme";

import { formatDateForDatePicker, getDateFromTimeStamps } from "../../../utils/date";
import ClassicContainer from "../../../layouts/containers/ClassicContainer";
import Description from "../../../components/atoms/typographies/Description";
import CardHeader from "../../../layouts/containers/CardHeader";
import DatePicker from "../../../components/atoms/formFields/DatePicker";
import TextButton from "../../../components/atoms/buttons/TextButton";
import CancelIcon from "../../../components/atoms/icons/CancelIcon";
import ClassicIconButton from "../../../components/atoms/buttons/IconButton";

const ProjectTime = ({ project, mutation }) => {
	//hook for displaying the editing mode
	const [editMode, setEditMode] = useState(false);

	//calls the functions of react hook form
	const { register, handleSubmit } = useForm();

	//update the project on trigger and turn off the edit mode
	const onSubmit = async (e) => {
		try {
			mutation(e);
			setEditMode(false);
			return toast.success("Chantier modifié");
		} catch (e) {
			console.error(e);
		}
	};

	return (
		<ClassicContainer variant="classic">
			<CardHeader
				title={"Durée"}
				tools={
					<>
						{editMode ? (
							<TextButton type={"button"} onClick={handleSubmit(onSubmit)}>
								Valider
							</TextButton>
						) : (
							<Box />
						)}
						<ClassicIconButton
							icon={editMode ? <CancelIcon /> : <ModeIcon />}
							size={"medium"}
							type={"button"}
							onClick={() => setEditMode(!editMode)}
							variant={"contained"}
							focus={editMode}
						/>
					</>
				}
			/>
			<br />
			<Box sx={styles.container}>
				<Box sx={styles.line} />
				<Box sx={styles.dates}>
					{editMode ? (
						<DatePicker
							label={"Début"}
							defaultValue={formatDateForDatePicker(project?.start_date)}
							register={register}
							name={"start_date"}
						/>
					) : (
						<Description child={`Début: ${getDateFromTimeStamps(project?.start_date)}`} />
					)}
					{editMode ? (
						<DatePicker
							label={"Fin"}
							defaultValue={formatDateForDatePicker(project?.end_date)}
							register={register}
							name={"end_date"}
						/>
					) : (
						<Description child={`Fin: ${getDateFromTimeStamps(project?.end_date)}`} />
					)}
				</Box>
			</Box>
		</ClassicContainer>
	);
};

const styles = {
	container: {
		display: "flex",
		flexDirection: "row",
		justifyContent: "center",
		width: "100%",
		height: "100%",
		minHeight: "150px",
		alignItems: "center",
	},
	line: {
		width: "4px",
		height: "90%",
		backgroundColor: theme.palette.primary.main,
		borderRadius: "25%",
	},
	dates: {
		marginLeft: "2rem",
		display: "flex",
		flexDirection: "column",
		justifyContent: "space-between",
		alignItems: "center",
		height: "100%",
	},
};

export default ProjectTime;
