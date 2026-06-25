import { Box } from "@mui/material";
import Annotation from "../../../components/atoms/typographies/Annotation";
import FormStatus from "./FormStatus";
import theme from "../../../style/theme";
import { useToggle } from "../../../hooks/useToggle";
import CustomModal from "../../../layouts/containers/CustomModal";
import FormDispatcher from "./FormDispatcher";
import { useForm } from "react-hook-form";
import { useFormData } from "../hooks/useFormsUserData";
import FormButtons from "../../../components/molecules/forms/FormButtons";
import FormHeader from "../../../components/molecules/forms/FormHeader";
import { useState } from "react";

const FormFiller = ({ form }) => {
  const [isOpen, setIsOpen] = useToggle();
  const { register, control } = useForm();
  const [formAnswers, setFormAnswers] = useState({});
  console.log(form);
  const { form: formTemplate, isLoading } = useFormData(
    form.form_template_id._id
  );
  return (
    <>
      <Box sx={styles.mainBox} onClick={setIsOpen}>
        <Annotation child={form?.name} />
        <FormStatus form={form} />
      </Box>
      <CustomModal handleClose={setIsOpen} open={isOpen}>
        <FormHeader title={formTemplate?.name} handleClose={setIsOpen} />
        <FormDispatcher
          form_structure={formTemplate?.form_structure}
          register={register}
          control={control}
          isLoading={isLoading}
          view={"modal"}
        />
        <FormButtons />
      </CustomModal>
    </>
  );
};

const styles = {
  mainBox: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    justifyContent: "space-between",
    padding: "3px",
    borderRadius: "3px",
    "&:hover": {
      backgroundColor: theme.palette.enhancedContainer.main,
      cursor: "pointer",
    },
  },
};

export default FormFiller;
