import { useEffect, useState } from "react";
import TextButton from "../../atoms/buttons/TextButton";
import { Box } from "@mui/material";
import "./PDF.css";

const styles = {
  viewer: {
    border: "none",
    height: "75vh",
    width: "100%",
    backgroundColor: "#f7f7f7",
  },
  message: {
    minHeight: "75vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
  },
  buttonsHolder: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    width: "100%",
  },
};

const base64ToBlob = (base64, contentType = "application/pdf") => {
  const byteCharacters = atob(base64);
  const byteNumbers = Array.from(byteCharacters, (character) =>
    character.charCodeAt(0)
  );
  const byteArray = new Uint8Array(byteNumbers);
  return new Blob([byteArray], { type: contentType });
};

const PDFDocumentDisplay = ({ fileURL, fileName }) => {
  const [pdfBlob, setPdfBlob] = useState(null);
  const [pdfObjectUrl, setPdfObjectUrl] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let objectUrl = "";
    let isMounted = true;

    async function loadPdf() {
      setIsLoading(true);
      setHasError(false);

      try {
        const response = await fetch(fileURL);
        if (!response.ok) throw new Error("Impossible de charger le PDF");

        const contentType = response.headers.get("content-type") || "";
        const blob = contentType.includes("application/pdf")
          ? await response.blob()
          : base64ToBlob(await response.json());

        objectUrl = URL.createObjectURL(blob);

        if (isMounted) {
          setPdfBlob(blob);
          setPdfObjectUrl(objectUrl);
        }
      } catch (error) {
        console.error(error);
        if (isMounted) setHasError(true);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    loadPdf();

    return () => {
      isMounted = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [fileURL]);

  const onClickDownload = () => {
    if (!pdfBlob) return;

    const url = window.URL.createObjectURL(pdfBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    link.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <>
      {isLoading ? (
        <Box sx={styles.message}>Chargement du PDF...</Box>
      ) : hasError ? (
        <Box sx={styles.message}>Impossible d'afficher ce PDF.</Box>
      ) : (
        <Box
          component="iframe"
          title={fileName}
          src={pdfObjectUrl}
          sx={styles.viewer}
        />
      )}
      <Box component="div" sx={styles.buttonsHolder}>
        <TextButton onClick={onClickDownload} type="button" disabled={!pdfBlob}>
          Télécharger
        </TextButton>
      </Box>
    </>
  );
};

export default PDFDocumentDisplay;
