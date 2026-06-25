import FilesDisplayCardView from "./FilesDisplayCard.View";
import { useCallback, useEffect, useState } from "react";

import { useParams } from "react-router-dom";
import { getDocuments } from "../../../../api/documentServices";
import { useCurrentProjectState } from "../../../../store/currentProjectStore";

const getId = (value) => (typeof value === "object" && value !== null ? value._id : value);

const FilesDisplayCard = ({ state, entity, typeOfDoc }) => {
	const { id } = useParams();
	const [documents, setDocuments] = useState([]);
	const { currentProject } = useCurrentProjectState();
	const projectId = currentProject?._id || getId(state?.project_id);
	const missionId = getId(state?._id);

	const refreshDocuments = useCallback(() => {
		/*if (entity === "task") {
      setDocuments(state.files);
    } else {
      if (typeOfDoc === "files") {
        if (entity === "")
        getDocuments(entity, id).then((data) => setDocuments(data.results));
      } else if (typeOfDoc === "plans") {
        if (entity === "mission") {
          setDocuments([
            {
              _id: getRandomNumber(100),
              name: `Plan_${getRandomNumber(1000)}.pdf`,
            },
          ]);
        }
      }
    }*/
		if (!projectId && !missionId) return;

		if (typeOfDoc === "files") {
			if (entity === "project") {
				getDocuments(projectId || id)
					.then((data) => setDocuments(data.results))
					.catch((error) => console.error(error));
			} else if (entity === "mission") {
				getDocuments(null, {
					missionId,
					zone: getId(state?.zone),
					level: getId(state?.level),
				})
					.then((data) => setDocuments(data.results))
					.catch((error) => console.error(error));
			}
		}
	}, [state, typeOfDoc, entity, projectId, missionId, id]);

	useEffect(() => {
		refreshDocuments();
	}, [refreshDocuments]);
	// hook and function to open and close the popOver to add files
	const [open, setOpen] = useState(false);
	const handleOpen = () => setOpen(true);
	const handleClose = () => setOpen(false);
	return (
		<FilesDisplayCardView
			state={state}
			documents={documents}
			open={open}
			handleOpen={handleOpen}
			handleClose={handleClose}
			entity={entity}
			typeOfDoc={typeOfDoc}
			setDocuments={setDocuments}
			refreshDocuments={refreshDocuments}
		/>
	);
};

export default FilesDisplayCard;
