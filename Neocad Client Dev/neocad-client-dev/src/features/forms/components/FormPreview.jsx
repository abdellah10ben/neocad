import ClassicContainer from "../../../layouts/containers/ClassicContainer";
import { useForm } from "react-hook-form";
import { Box } from "@mui/material";
import CardHeader from "../../../layouts/containers/CardHeader";
import theme from "../../../style/theme";
import FormDispatcher from "./FormDispatcher";

const FormPreview = ({ form }) => {
  const { register, control } = useForm();

  return (
    <ClassicContainer variant="classic">
      <Box component="div" sx={styles.body}>
        <CardHeader title={"Aperçu du formulaire"} />
        <br />
        <FormDispatcher
          form_structure={form.form_structure}
          control={control}
          register={register}
          disabled
        />
      </Box>
    </ClassicContainer>
  );
};

const styles = {
  formContainer: {
    display: "flex",
    flexDirection: "row",
    gap: "10px",
    flexWrap: "wrap",
  },
  input: {
    width: "45%",
    display: "flex",
    alignItems: "center",
  },
  body: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    padding: "5px",
  },
  line: {
    width: "90%",
    height: "2px",
    borderRadius: "5px",
    backgroundColor: theme.palette.primary.main,
    marginTop: "5px",
  },
  fileBox: {
    display: "flex",
    alignSelf: "center",
    height: "100%",
  },
};

export default FormPreview;
