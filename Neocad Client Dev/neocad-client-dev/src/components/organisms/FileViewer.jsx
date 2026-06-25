import React, { useState } from "react";
import { Box } from "@mui/material";
import CustomModal from "../../layouts/containers/CustomModal";
import FileIcon from "../../components/atoms/icons/FileIcon";
import Annotation from "../../components/atoms/typographies/Annotation";
import FormHeader from "../../components/molecules/forms/FormHeader";
import PDFDocumentDisplay from "../molecules/displayFiles/PDFDocumentDisplay";
import ImageDocumentDisplay from "../molecules/displayFiles/ImageDocumentDisplay";

const styles = {
  files: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: "5px",
    cursor: "pointer",
  },
  view: {
    height: "90vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
};

const FileViewer = ({ file }) => {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const typeOfFile = file.name.split(".").pop()?.toLowerCase();
  return (
    <>
      <Box component="div" sx={styles.files} onClick={handleOpen}>
        <FileIcon fontSize={"medium"} />
        <Annotation key={file._id} child={file.name} />
      </Box>
      <CustomModal
        child={
          <Box component="div" sx={styles.view}>
            <FormHeader title={file.name} handleClose={handleClose} />
            {typeOfFile === "pdf" ? (
              <PDFDocumentDisplay
                fileURL={file.file_url}
                fileName={file.name}
              />
            ) : null}
            {typeOfFile === "jpg" ||
            typeOfFile === "png" ||
            typeOfFile === "jpeg" ? (
              <ImageDocumentDisplay
                fileURL={file.file_url}
                fileName={file.name}
              />
            ) : null}
          </Box>
        }
        open={open}
        handleClose={handleClose}
      />
    </>
  );
};

export default FileViewer;
