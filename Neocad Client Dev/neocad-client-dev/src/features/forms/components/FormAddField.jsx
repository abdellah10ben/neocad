import { Box } from "@mui/material";
import TextInput from "../../../components/atoms/formFields/TextInput";
import { useForm } from "react-hook-form";
import FormButtons from "../../../components/molecules/forms/FormButtons";
import { toast } from "react-toastify";
import Select from "../../../components/atoms/formFields/Select";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createFormField } from "../../../api/formsServices";

const FormAddField = ({ handleClose, section_id, template }) => {
  const formTypes = [
    { _id: 0, name: "textarea" },
    { _id: 1, name: "checkbox" },
    { _id: 2, name: "date" },
    { _id: 3, name: "file" },
    { _id: 4, name: "select" },
  ];
  const queryClient = useQueryClient();
  const { mutate: createFormFieldMutation } = useMutation({
    mutationFn: (data) => createFormField(data, template, section_id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["forms"],
      });
      handleClose();
      return toast.success("Champs ajouté!");
    },
  });

  const { register, handleSubmit } = useForm();
  function formatData(data) {
    return {
      label: data.label,
      field_type: formTypes[data.field].name,
    };
  }
  const onSubmit = async (e) => {
    const formatted = formatData(e);
    try {
      createFormFieldMutation(formatted, template, section_id);
    } catch (e) {
      console.error(e);
    }
  };
  return (
    <Box component="div" sx={styles.mainContainer}>
      <TextInput
        name="label"
        label="Label"
        placeholder="Localisation"
        register={register}
        required
      />
      <Select
        label="Types de champs"
        name="field"
        register={register}
        listItems={formTypes}
        defaultValue={""}
        required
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

export default FormAddField;
