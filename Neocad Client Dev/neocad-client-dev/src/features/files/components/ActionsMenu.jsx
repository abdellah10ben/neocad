import { useCallback, useState } from "react";
import { Box, IconButton } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import DownloadIcon from "@mui/icons-material/Download";
import NoteAddIcon from "@mui/icons-material/NoteAdd";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useDropzone } from "react-dropzone";
import { toast } from "react-toastify";

import CustomModal from "../../../layouts/containers/CustomModal";
import { useToggle } from "../../../hooks/useToggle";
import FormHeader from "../../../components/molecules/forms/FormHeader";
import FileIcon from "../../../components/atoms/icons/FileIcon";
import UploadedFileIcon from "../../../components/atoms/icons/UploadedFileIcon";
import Description from "../../../components/atoms/typographies/Description";
import theme from "../../../style/theme";
import { addNewDocumentVersion } from "../../../api/documentServices";
import TextButton from "../../../components/atoms/buttons/TextButton";

function ActionsMenu({ data }) {
	const [isOpen, setIsOpen] = useToggle(false);
	const queryClient = useQueryClient();
	//hook for the uploaded file
	const [fileUploaded, setFileUploaded] = useState(null);

	const [anchorEl, setAnchorEl] = useState(null);
	const open = Boolean(anchorEl);
	const handleClick = (event) => {
		setAnchorEl(event.currentTarget);
	};

	/* const handleDownload = (data) => {
		setAnchorEl(null);
		fetch(`${data.link}`).then((response) => {
			response.blob().then((blob) => {
				let url = window.URL.createObjectURL(blob);
				let a = document.createElement("a");
				a.href = url;
				a.download = `${data.name}`;
				a.click();
			});
		});
	}; */
	const options = [
		/* {
			id: 1,
			label: (
				<>
					<DownloadIcon fontSize="small" sx={{ mr: 1 }} /> <span>Télécharger</span>
				</>
			),
			onClick: () => handleDownload(data),
		}, */
		{
			id: 2,
			label: (
				<>
					<NoteAddIcon fontSize="small" sx={{ mr: 1 }} /> <span>Ajouter une nouvelle version</span>
				</>
			),
			onClick: () => {
				setAnchorEl(null);
				setIsOpen(true);
			},
		},
	];

	const { mutate: uploadNewVersionMutation } = useMutation({
		mutationFn: (values) => addNewDocumentVersion(data.id, values),
		onSuccess: () => {
			queryClient.invalidateQueries(["files"]);
			return toast.success("Nouveaux fichiers ajoutés avec succès");
		},
	});

	const onDrop = useCallback((acceptedFiles) => {
		//uploadNewVersionMutation({ file: acceptedFiles[0] });
		setFileUploaded(acceptedFiles[0]);
	}, []);
	const { getRootProps, getInputProps, isDragActive } = useDropzone({
		onDrop,
		multiple: false,
		accept: {
			"application/pdf": [".pdf"],
		},
	});

	const handleSubmit = async () => {
		try {
			if (fileUploaded) {
				return uploadNewVersionMutation({ file: fileUploaded });
			}
		} catch (error) {
			console.log(error);
		} finally {
			setFileUploaded(null);
		}
	};

	return (
		<div className="action-btn">
			<IconButton
				sx={{ m: 0 }}
				size="small"
				aria-label="more"
				id="long-button"
				aria-controls={open ? "actions-menu" : undefined}
				aria-expanded={open ? "true" : undefined}
				aria-haspopup="true"
				onClick={handleClick}>
				<MoreVertIcon />
			</IconButton>
			<Menu
				id="actions-menu"
				MenuListProps={{
					"aria-labelledby": "long-button",
				}}
				anchorEl={anchorEl}
				open={open}
				onClose={() => setAnchorEl(null)}>
				{options.map((option) => (
					<MenuItem key={option.id} onClick={option.onClick}>
						{option.label}
					</MenuItem>
				))}
			</Menu>
			{isOpen && (
				<CustomModal handleClose={setIsOpen} open={isOpen}>
					<FormHeader title="Ajouter une nouvelle version" handleClose={setIsOpen} />
					<Box sx={styles.body}>
						{fileUploaded?.name ? (
							<Box component="div" sx={styles.previewFile}>
								<FileIcon fontSize={"large"} />
								<p>{fileUploaded?.name}</p>
							</Box>
						) : (
							<Box component="div" sx={styles.dragndrop} {...getRootProps()}>
								<UploadedFileIcon fontSize={"large"} />
								<br />
								<input name="file" {...getInputProps()} />
								{isDragActive ? (
									<Description child={"Déposer votre document ici"} />
								) : (
									<Description child={"Glisser un document ou cliquer pour choisir un document"} />
								)}
							</Box>
						)}
						<br />
						<Box component="div" sx={styles.buttonsHolder}>
							<TextButton type={"button"} onClick={() => setFileUploaded(null)}>
								Effacer
							</TextButton>
							<TextButton type={"button"} onClick={handleSubmit}>
								Valider
							</TextButton>
						</Box>
					</Box>
				</CustomModal>
			)}
		</div>
	);
}

const styles = {
	body: {
		display: "flex",
		justifyContent: "space-between",
		alignItems: "center",
		flexDirection: "column",
		minHeight: "15rem",
		paddingTop: "2rem",
	},
	input: {
		width: "75%",
		display: "flex",
		flexDirection: "column",
		gap: "1rem",
	},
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
	buttonsHolder: {
		display: "flex",
		flexDirection: "row",
		width: "100%",
		justifyContent: "space-around",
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
};

export default ActionsMenu;
