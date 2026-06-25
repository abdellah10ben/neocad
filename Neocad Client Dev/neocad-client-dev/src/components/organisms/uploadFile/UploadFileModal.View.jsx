import { Box } from "@mui/material";
import FormHeader from "../../molecules/forms/FormHeader";
import TextButton from "../../atoms/buttons/TextButton";
import LevelZoneForm from "../../molecules/forms/LevelZoneForm";
import SelectFormField from "../../atoms/formFields/Select";
import DragAndDropZone from "../../molecules/upload/DragAndDropZone";
import Annotation from "../../atoms/typographies/Annotation";

const UploadFileModalView = ({
	entity,
	state,
	handleClose,
	fileUploaded,
	setFileUploaded,
	onSubmit,
	typeOfDoc,
	register,
	handleSubmit,
	setLevelSelected,
	zonesList,
	levelsList,
	lotsList,
	phasesList,
	docsCategories,
}) => {
	return (
		<>
			<FormHeader title={typeOfDoc === "files" ? "Ajouter un fichier" : "Ajouter un plan"} handleClose={handleClose} />
			<br />
			<Box sx={styles.body}>
				<DragAndDropZone fileUploaded={fileUploaded} setFileUploaded={setFileUploaded} multiple={false} />
				<br />
				<Box sx={styles.input}>
					{entity === "project" ? (
						<LevelZoneForm
							register={register}
							setLevelSelected={setLevelSelected}
							zonesList={zonesList}
							levelsList={levelsList}
						/>
					) : null}
					{entity === "mission" ? (
						<Annotation
							child={`Classement mission: ${state?.phase_id?.name || "-"} - ${
								state?.level?.name || "-"
							} / ${state?.zone?.name || "-"}`}
						/>
					) : null}
					<SelectFormField
						name={"document_category"}
						register={register}
						listItems={docsCategories}
						label={"Catégorie du document"}
						defaultValue={""}
						disabled={!docsCategories?.length > 0}
						required
					/>
					<SelectFormField
						name={"lot"}
						register={register}
						listItems={lotsList}
						label={"Lot"}
						defaultValue={""}
						disabled={!lotsList?.length > 0}
						required
					/>
					<SelectFormField
						name={"phase"}
						register={register}
						listItems={phasesList}
						label={"Phase"}
						defaultValue={""}
						disabled={!phasesList?.length > 0}
						required
					/>
				</Box>
				<br />
				<Box component="div" sx={styles.buttonsHolder}>
					<TextButton type={"button"} onClick={() => setFileUploaded(null)}>
						Effacer
					</TextButton>
					<TextButton type={"button"} onClick={handleSubmit(onSubmit)}>
						Sauvegarder
					</TextButton>
				</Box>
			</Box>
		</>
	);
};

const styles = {
	body: {
		display: "flex",
		justifyContent: "space-between",
		alignItems: "center",
		flexDirection: "column",
		minHeight: "15rem",
	},
	input: {
		width: "75%",
		display: "flex",
		flexDirection: "column",
		gap: "1rem",
	},
	buttonsHolder: {
		display: "flex",
		flexDirection: "row",
		width: "100%",
		justifyContent: "space-around",
	},
};

export default UploadFileModalView;
