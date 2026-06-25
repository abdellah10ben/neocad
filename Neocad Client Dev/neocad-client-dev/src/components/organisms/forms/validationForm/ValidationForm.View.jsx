import { Box } from "@mui/material";
import DragAndDropZone from "../../../molecules/upload/DragAndDropZone";
import TextInput from "../../../atoms/formFields/TextInput";
import TextButton from "../../../atoms/buttons/TextButton";

const ValidationFormView = ({
  filesUploaded,
  setFilesUploaded,
  register,
  handleSubmit,
  onSubmit,
}) => {
  return (
    <Box component="div" sx={styles.mainContainer}>
      <br />
      <DragAndDropZone
        setFileUploaded={setFilesUploaded}
        fileUploaded={filesUploaded}
        multiple={true}
      />
      <br />
      <Box component="div" sx={styles.inputs}>
        <TextInput
          label="Commentaires"
          name={"commentary"}
          register={register}
          id={"validation-commentary"}
          multiline={4}
          required
        />
      </Box>
      <br />
      <Box component="div" sx={styles.buttonsHolder}>
        <TextButton type={"button"} onClick={() => setFilesUploaded(null)}>
          Effacer
        </TextButton>
        <TextButton onClick={handleSubmit(onSubmit)} type="button">
          Valider
        </TextButton>
      </Box>
    </Box>
  );
};

const styles = {
  mainContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  inputs: {
    width: "75%",
  },
  buttonsHolder: {
    display: "flex",
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-around",
  },
};

export default ValidationFormView;
