import { Box } from "@mui/material";
import TextButton from "../../atoms/buttons/TextButton";

const styles = {
  img: {
    maxHeight: "75vh",
    width: "auto",
  },
  buttonsHolder: {
    display: "flex",
    justifyContent: "flex-end",
  },
};

const ImageDocumentDisplay = ({ fileURL, fileName }) => {
  const onClickDownload = () => {
    fetch(`${fileURL}`).then((response) => {
      response.blob().then((blob) => {
        let url = window.URL.createObjectURL(blob);
        let a = document.createElement("a");
        a.href = url;
        a.download = `${fileName.split(".")[0]}.${fileName.split(".")[1]}`;
        a.click();
      });
    });
  };
  return (
    <>
      <Box
        component="img"
        alt={`${fileName}-img`}
        src={fileURL}
        sx={styles.img}
      />
      <Box component="div" sx={styles.buttonsHolder}>
        <TextButton onClick={onClickDownload} type="button">
          Télécharger
        </TextButton>
      </Box>
    </>
  );
};

export default ImageDocumentDisplay;
