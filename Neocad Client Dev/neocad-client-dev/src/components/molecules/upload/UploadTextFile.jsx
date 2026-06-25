import { Button } from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import FilePresentIcon from "@mui/icons-material/FilePresent";

const UploadTextFile = ({ children, color }) => {
  return (
    <Button variant={"outlined"} sx={styles.button} color={color}>
      {children}
      {color === "error" ? <UploadFileIcon /> : <FilePresentIcon />}
    </Button>
  );
};

const styles = {
  button: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
  },
};

export default UploadTextFile;
