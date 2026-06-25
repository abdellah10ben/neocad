import TextButtonLight from "../../../components/atoms/buttons/TextButtonLight";
import { useToggle } from "../../../hooks/useToggle";
import CustomModal from "../../../layouts/containers/CustomModal";
import MarksIcon from "../../../components/atoms/buttons/MarksIcon";
import { useCallback, useState } from "react";
import FormHeader from "../../../components/molecules/forms/FormHeader";
import { Box } from "@mui/material";
import FileIcon from "../../../components/atoms/icons/FileIcon";
import UploadedFileIcon from "../../../components/atoms/icons/UploadedFileIcon";
import Description from "../../../components/atoms/typographies/Description";
import TextButton from "../../../components/atoms/buttons/TextButton";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import theme from "../../../style/theme";
import { useDropzone } from "react-dropzone";
import { useForm } from "react-hook-form";
import { useDocumentsCategories } from "../../files/hooks/useDocumentsCategories";
import { addOneDocumentToProject } from "../../../api/documentServices";
import { toast } from "react-toastify";
import { useCurrentProjectState } from "../../../store/currentProjectStore";
import SelectFormField from "../../../components/atoms/formFields/Select";
import Annotation from "../../../components/atoms/typographies/Annotation";

const UploadFileFormBuilder = ({ task, label, disabled }) => {
  const [isOpen, setIsOpen] = useToggle(false);
  const { currentProject } = useCurrentProjectState();
  const queryClient = useQueryClient();
  const { register, handleSubmit } = useForm();
  // get documents categories
  const { docsCategories } = useDocumentsCategories();
  // create document
  const { mutate: addNewDocumentMutation } = useMutation({
    mutationFn: (data) => addOneDocumentToProject(data),
    onSuccess: () => {
      queryClient.invalidateQueries(["files", currentProject?._id]);
      setIsOpen();
      return toast.success("Document ajouté!");
    },
  });
  //hook for the uploaded file
  const [fileUploaded, setFileUploaded] = useState(null);
  const onDrop = useCallback((acceptedFiles) => {
    setFileUploaded(acceptedFiles);
  }, []);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: true,
    accept: {
      "application/pdf": [".pdf"],
    },
  });
  const onSubmit = async (e) => {
    if (!fileUploaded) return toast.error("Vous devez choisir un fichier");
    try {
      addNewDocumentMutation({
        file: fileUploaded,
        project_id: currentProject?._id,
        filters: e,
      });
    } catch (e) {
      console.error(e);
    }
  };
  return (
    <>
      <TextButtonLight onClick={setIsOpen}>
        <MarksIcon validated={fileUploaded} /> {label}
      </TextButtonLight>
      {fileUploaded
        ? fileUploaded.map((element) => (
            <Annotation child={element.name} key={element._id} />
          ))
        : null}
      {isOpen && (
        <CustomModal handleClose={setIsOpen} open={isOpen}>
          <FormHeader title={"Ajouter un fichier"} handleClose={setIsOpen} />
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
                  <Description child={"Déposer vos documents ici"} />
                ) : (
                  <Description
                    child={
                      "Glisser des documents ou cliquer pour choisir des documents"
                    }
                  />
                )}
              </Box>
            )}
            <br />
            <Box component="div" sx={styles.input}>
              <SelectFormField
                name={"document_category"}
                register={register}
                listItems={docsCategories}
                label={"Catégorie du document"}
                defaultValue={""}
                disabled={!docsCategories?.length > 0}
                required
              />
            </Box>
            <br />
            <Box component="div" sx={styles.buttonsHolder}>
              <TextButton type={"button"} onClick={() => setFileUploaded(null)}>
                Effacer
              </TextButton>
              <TextButton
                type={"button"}
                onClick={handleSubmit(onSubmit)}
                disabled={disabled}
              >
                Valider
              </TextButton>
            </Box>
          </Box>
        </CustomModal>
      )}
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
export default UploadFileFormBuilder;
