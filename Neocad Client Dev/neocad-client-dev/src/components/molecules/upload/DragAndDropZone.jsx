import { Box } from "@mui/material";
import FileIcon from "../../atoms/icons/FileIcon";
import UploadedFileIcon from "../../atoms/icons/UploadedFileIcon";
import Description from "../../atoms/typographies/Description";
import theme from "../../../style/theme";
import { useCallback } from "react";
import { useDropzone } from "react-dropzone";

const DragAndDropZone = ({ fileUploaded, setFileUploaded, multiple }) => {
	const onDrop = useCallback((acceptedFiles) => {
		setFileUploaded(multiple ? acceptedFiles : acceptedFiles[0]);
	}, [multiple, setFileUploaded]);
	const { getRootProps, getInputProps, isDragActive } = useDropzone({
		onDrop,
		multiple: multiple,
		accept: {
			"application/pdf": [".pdf"],
		},
	});

	return (
		<>
			{fileUploaded ? (
				<>
					<Box component="div" sx={styles.previewFile}>
						{multiple ? (
							<FileIcon fontSize={"large"} />
						) : (
							<>
								<FileIcon fontSize={"large"} />
								<p>{fileUploaded.name}</p>
							</>
						)}
					</Box>
					{multiple ? (
						<Box component="div" sx={styles.multipleFiles}>
							{fileUploaded.map((element) => (
								<p>- {element.name}</p>
							))}
						</Box>
					) : null}
				</>
			) : (
				<Box component="div" sx={styles.dragndrop} {...getRootProps()}>
					<UploadedFileIcon fontSize={"large"} />
					<br />
					<input name="file" {...getInputProps()} />
					{isDragActive ? (
						<Description child={multiple ? "Déposer vos documents ici" : "Déposer votre document ici"} />
					) : (
						<Description
							child={
								multiple
									? "Glisser ou cliquer pour choisir des documents"
									: "Glisser ou cliquer pour choisir un document"
							}
						/>
					)}
				</Box>
			)}
		</>
	);
};

const styles = {
	dragndrop: {
		border: "dashed 2px",
		borderColor: theme.palette.primary.main,
		backgroundColor: theme.palette.background.main,
		height: "10rem",
		width: "75%",
		padding: "5px",
		display: "flex",
		color: theme.palette.primary.main,
		flexDirection: "column",
		justifyContent: "center",
		alignItems: "center",
		fontSize: "large",
		borderRadius: "10px",
		"&:hover": {
			borderColor: theme.palette.secondary.main,
		},
	},
	previewFile: {
		border: "dashed 2px",
		borderColor: theme.palette.primary.main,
		backgroundColor: theme.palette.background.main,
		height: "10rem",
		width: "75%",
		padding: "5px",
		display: "flex",
		flexDirection: "column",
		alignItems: "center",
		borderRadius: "10px",
		justifyContent: "center",
	},
	multipleFiles: {
		display: "flex",
		flexDirection: "row",
		alignItems: "flex-start",
		justifyContent: "space-between",
		width: "75%",
		flexWrap: "wrap",
	},
};

export default DragAndDropZone;
