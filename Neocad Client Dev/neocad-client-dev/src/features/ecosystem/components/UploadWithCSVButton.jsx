import { Box } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { toast } from "react-toastify";
import { uploadCompaniesWithCSV } from "../../../api/companyServices";
import { uploadUsersWithCSV } from "../../../api/userServices";
import TextButton from "../../../components/atoms/buttons/TextButton";
import FileIcon from "../../../components/atoms/icons/FileIcon";
import UploadedFileIcon from "../../../components/atoms/icons/UploadedFileIcon";
import Description from "../../../components/atoms/typographies/Description";
import FormHeader from "../../../components/molecules/forms/FormHeader";
import { useToggle } from "../../../hooks/useToggle";
import CustomModal from "../../../layouts/containers/CustomModal";
import theme from "../../../style/theme";

function UploadWithCSVButton({ entity }) {
	const [isOpen, setIsOpen] = useToggle(false);
	const queryClient = useQueryClient();

	const isCompanies = entity === "companies";

	//hook for the uploaded file
	const [fileUploaded, setFileUploaded] = useState(null);

	const onDrop = useCallback((acceptedFiles) => {
		setFileUploaded(acceptedFiles[0]);
	}, []);
	const { getRootProps, getInputProps, isDragActive } = useDropzone({
		onDrop,
		multiple: false,
		accept: {
			"text/csv": [".csv"],
		},
	});

	// mutate companies
	const { mutate: uploadCompaniesMutation } = useMutation({
		mutationFn: (data) => uploadCompaniesWithCSV(data),
		onSuccess: () => {
			queryClient.invalidateQueries(["companies"]);
			setIsOpen();
			return toast.success("Les entreprises ont bien été ajoutées");
		},
	});

	// mutate collaborators
	const { mutate: uploadCollaboratorsMutation } = useMutation({
		mutationFn: (data) => uploadUsersWithCSV(data),
		onSuccess: () => {
			queryClient.invalidateQueries(["users"]);
			setIsOpen();
			return toast.success("Les collaborateurs ont bien été ajoutés");
		},
	});

	const handleSubmit = async (e) => {
		try {
			if (fileUploaded) {
				if (isCompanies) {
					return uploadCompaniesMutation({ file: fileUploaded });
				} else {
					return uploadCollaboratorsMutation({ file: fileUploaded });
				}
			}
		} catch (error) {
			console.log(error);
		} finally {
			setFileUploaded(null);
		}
	};

	return (
		<>
			<TextButton onClick={setIsOpen}>
				Importez vos {isCompanies ? "entreprises" : "collaborateurs"} depuis un fichier CSV
			</TextButton>
			{isOpen && (
				<CustomModal handleClose={setIsOpen} open={isOpen}>
					<FormHeader title={`Ajouter des ${isCompanies ? "entreprises" : "collaborateurs"}`} handleClose={setIsOpen} />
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
		</>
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

export default UploadWithCSVButton;
