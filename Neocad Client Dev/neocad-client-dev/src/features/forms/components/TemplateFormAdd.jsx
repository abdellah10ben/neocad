import TextInput from "../../../components/atoms/formFields/TextInput";
import { useForm } from "react-hook-form";
import FormButtons from "../../../components/molecules/forms/FormButtons";
import { Box } from "@mui/material";
import { toast } from "react-toastify";

const TemplateFormAdd = ({ handleClose, duplicatedForm }) => {
  const { register, handleSubmit } = useForm();
  const onSubmit = async (e) => {
    let formattedData;
    if (duplicatedForm) {
      formattedData = duplicatedForm;
      formattedData.name = e.name;
      formattedData.description = e.description;
      formattedData.tasks_id = [];
    } else {
      formattedData = e;
    }
    try {
      //TODO post api request
      console.log(formattedData);
      handleClose();
      return toast.success("Template ajouté !");
    } catch (e) {
      console.error(e);
    }
  };
  return (
    <Box component="div" sx={styles.mainContainer}>
      <TextInput
        name={"name"}
        register={register}
        required
        label={"Titre"}
        placeholder={"Formulaire d'autoévaluation"}
      />
      <TextInput
        name={"description"}
        register={register}
        required
        label={"Description"}
        placeholder={"Grille d'auto-évaluation pour sous-traitant"}
        multiline={3}
      />
      <FormButtons onClickSubmit={handleSubmit(onSubmit)} />
    </Box>
  );
};

const styles = {
  mainContainer: {
    marginTop: "15px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
};

export default TemplateFormAdd;
