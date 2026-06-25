import UploadFileModalView from "./UploadFileModal.View";
import { useState } from "react";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";

import { addOneDocumentToProject } from "../../../api/documentServices";
import { useCurrentProjectState } from "../../../store/currentProjectStore";
import { useDocumentsCategories } from "../../../features/files/hooks/useDocumentsCategories";
import { useProjectLevelsAndZones } from "../../../hooks/useProjectLevelsAndZones";
import { useProjectLots } from "../../../hooks/useProjectLots";
import { usePhases } from "../../../hooks/usePhases";

//TODO add button to chose between plan and file
const getId = (value) => (typeof value === "object" && value !== null ? value._id : value);

const UploadFileModal = ({ handleClose, entity, typeOfDoc, state, onUploaded }) => {
	const { currentProject } = useCurrentProjectState();
	const projectId = currentProject?._id || getId(state?.project_id);
	const missionId = getId(state?._id);

	const { register, handleSubmit } = useForm();

	// queryClient
	const queryClient = useQueryClient();

	//hook for the uploaded file
	const [fileUploaded, setFileUploaded] = useState(null);

	//hook for the level selected in the form
	const [levelSelected, setLevelSelected] = useState(null);

	// get project's levels and zones
	const { levels: levelsList, zones: zonesList } = useProjectLevelsAndZones(levelSelected);

	// get documents categories
	const { docsCategories } = useDocumentsCategories();

	// get project's lots
	const { lots: lotsList } = useProjectLots();

	// get phases
	const { phases: phasesList } = usePhases();

	// createMission mutation
	const { mutate: addNewDocumentMutation } = useMutation({
		mutationFn: (data) => addOneDocumentToProject(data),
		onSuccess: () => {
			if (projectId) queryClient.invalidateQueries({ queryKey: ["files", projectId] });
			if (missionId) queryClient.invalidateQueries({ queryKey: ["mission-files", missionId] });
			if (onUploaded) onUploaded();
			handleClose();
			return toast.success("Document ajouté!");
		},
	});
	const onSubmit = async (e) => {
		if (!fileUploaded) return toast.error("Vous devez choisir un fichier");
		try {
			const filters = {
				...e,
				...(entity === "mission" && {
					level: getId(state?.level),
					zone: getId(state?.zone),
					phase: getId(state?.phase_id),
				}),
			};

			addNewDocumentMutation({
				file: fileUploaded,
				project_id: projectId,
				...(entity === "mission" && { missionId }),
				filters,
			});
		} catch (e) {
			console.error(e);
		}
	};

	return (
		<UploadFileModalView
			entity={entity}
			handleClose={handleClose}
			fileUploaded={fileUploaded}
			setFileUploaded={setFileUploaded}
			onSubmit={onSubmit}
			typeOfDoc={typeOfDoc}
			state={state}
			register={register}
			handleSubmit={handleSubmit}
			levelsList={levelsList}
			zonesList={zonesList}
			lotsList={lotsList}
			phasesList={phasesList}
			setLevelSelected={setLevelSelected}
			docsCategories={docsCategories}
		/>
	);
};

export default UploadFileModal;
