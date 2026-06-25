import UploadFileIcon from "@mui/icons-material/UploadFile";
import { Box } from "@mui/material";
import CardHeader from "../../../../layouts/containers/CardHeader";
import ClassicContainer from "../../../../layouts/containers/ClassicContainer";
import CustomModal from "../../../../layouts/containers/CustomModal";
import ClassicIconButton from "../../../atoms/buttons/IconButton";
import FileIcon from "../../../atoms/icons/FileIcon";
import Annotation from "../../../atoms/typographies/Annotation";
import Description from "../../../atoms/typographies/Description";
import UploadFileModal from "../../../organisms/uploadFile/UploadFileModal";

const styles = {
	body: {
		height: "90%",
		width: "100%",
		marginTop: "auto",
		display: "flex",
		flexWrap: "wrap",
		justifyContent: "flex-start",
		flexDirection: "row",
	},
	files: {
		display: "flex",
		flexDirection: "column",
		justifyContent: "flex-start",
		alignItems: "center",
		padding: "5px",
	},
};

const FilesDisplayCardView = ({
	state,
	handleClose,
	open,
	handleOpen,
	documents,
	entity,
	typeOfDoc,
	refreshDocuments,
}) => {
	return (
		<>
			<ClassicContainer variant="classic">
				<CardHeader
					title={typeOfDoc === "files" ? "Fichiers" : "Plans"}
					tool={
						<ClassicIconButton
							icon={<UploadFileIcon />}
							onClick={handleOpen}
							variant={"contained"}
							type={"button"}
							size={"medium"}
						/>
					}
				/>
				<br />
				{typeOfDoc === "files" ? (
					<Box sx={styles.body}>
						{documents?.length > 0 ? (
							documents?.map((file) => (
								<Box sx={styles.files} key={file._id}>
									<FileIcon fontSize={"medium"} />
									<Annotation key={file._id} child={file.name} />
								</Box>
							))
						) : (
							<Description child={"Pas de fichier associé"} />
						)}
					</Box>
				) : (
					<Box sx={styles.body}>
						{documents?.length > 0 ? (
							documents?.map((file) => (
								<Box sx={styles.files} key={file._id}>
									<FileIcon fontSize={"medium"} />
									<Annotation key={file._id} child={file.name} />
								</Box>
							))
						) : (
							<Description child={"Pas de plans associés"} />
						)}
					</Box>
				)}
			</ClassicContainer>
			<CustomModal handleClose={handleClose} open={open}>
				<UploadFileModal
					handleClose={handleClose}
					state={state}
					entity={entity}
					typeOfDoc={typeOfDoc}
					onUploaded={refreshDocuments}
				/>
			</CustomModal>
		</>
	);
};

export default FilesDisplayCardView;
