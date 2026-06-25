import { Box } from "@mui/material";
import Description from "../../../components/atoms/typographies/Description";
import theme from "../../../style/theme";
import TextInput from "../../../components/atoms/formFields/TextInput";
import CustomCheckbox from "../../../components/atoms/formFields/CustomCheckbox";
import DatePicker from "../../../components/atoms/formFields/DatePicker";
import UploadFileFormBuilder from "./UploadFileFormBuilder";
import Select from "../../../components/atoms/formFields/Select";
import Loader from "../../../components/atoms/icons/Loader";

const FormDispatcher = ({
  form_structure,
  isLoading,
  register,
  control,
  disabled,
  view,
}) => {
  console.log(form_structure);

  if (isLoading) {
    return <Loader />;
  }

  const getFormField = (formField) => {
    if (formField.field_type === "textarea") {
      return (
        <TextInput
          name={formField._id}
          label={formField.label}
          register={register}
          disabled={disabled}
          required
        />
      );
    } else if (formField.field_type === "checkbox") {
      return (
        <CustomCheckbox
          name={formField.label}
          control={control}
          _id={formField._id}
        />
      );
    } else if (formField.field_type === "date") {
      return (
        <DatePicker
          label={formField.label}
          register={register}
          name={formField._id}
        />
      );
    } else if (formField.field_type === "file") {
      return <UploadFileFormBuilder label={formField.label} disabled={true} />;
    } else if (formField.field_type === "select") {
      return (
        <Select
          name={formField._id}
          label={formField.label}
          register={register}
          listItems={formField.select_option}
        />
      );
    }
  };
  return (
    <>
      {form_structure?.map((subsection, index) => {
        return (
          <Box key={subsection._id}>
            <Description child={subsection.section_name} />
            <Box component="div" sx={styles.line} />
            {view === "modal" ? <p>{index}</p> : null}
            <br />
            <Box component="div" sx={styles.formContainer}>
              {subsection?.form_fields.map((element) => (
                <Box component="div" sx={styles.input} key={element._id}>
                  {getFormField(element)}
                </Box>
              ))}
            </Box>
            <br />
          </Box>
        );
      })}
    </>
  );
};
const styles = {
  formContainer: {
    display: "flex",
    flexDirection: "row",
    gap: "10px",
    flexWrap: "wrap",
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

export default FormDispatcher;
