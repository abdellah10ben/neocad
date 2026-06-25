import DataVizualizator from "../../../layouts/wrappers/DataVizualizator";
import ModuleHeaderWrapper from "../../../layouts/wrappers/ModuleHeaderWrapper";
import AddButton from "../../../components/atoms/buttons/AddButton";
import { useFiles } from "../hooks/useFiles";
import { useToggle } from "../../../hooks/useToggle";
import CustomModal from "../../../layouts/containers/CustomModal";
import UploadFileModal from "../../../components/organisms/uploadFile/UploadFileModal";
import FilesDataGrid from "./FilesDataGrid";
import { Navigate, useParams } from "react-router-dom";

const FilesModule = () => {
	const { id: projectIdParam } = useParams();
	const { files, isLoading, refetch, projectId } = useFiles();
	const [isOpen, setIsOpen] = useToggle();

	if (!projectId) {
		return <Navigate to="/projects" replace />;
	}

	if (projectIdParam === "undefined" || projectIdParam === "null") {
		return <Navigate to={`/projects/${projectId}/files`} replace />;
	}

	const handleRefreshData = () => {
		return refetch();
	};

	return (
		<>
			<DataVizualizator
				dataGrid={<FilesDataGrid dataList={files} handleRefreshData={handleRefreshData} />}
				header={
					<ModuleHeaderWrapper
						title={"Mes Fichiers"}
						tools={<AddButton withLabel={"Ajouter un nouveau fichier"} onClick={setIsOpen} />}
					/>
				}
				isDataLoading={isLoading}
			/>
			<CustomModal handleClose={setIsOpen} open={isOpen}>
				<UploadFileModal handleClose={setIsOpen} typeOfDoc={"files"} entity={"project"} />
			</CustomModal>
		</>
	);
};

export default FilesModule;
