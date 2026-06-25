import { useForm } from "react-hook-form";
import TextInput from "../../../components/atoms/formFields/TextInput";
import FormButtons from "../../../components/molecules/forms/FormButtons";
import { Box } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { createSection } from "../../../api/formsServices";

const FormAddSection = ({ handleClose, form_id }) => {
  // form hook
  const { register, handleSubmit } = useForm();

  // queryClient
  const queryClient = useQueryClient();

  const { mutate: createSectionMutation } = useMutation({
    mutationFn: (data) => createSection(data, form_id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["forms"],
      });
      handleClose();
      return toast.success("Section ajoutée");
    },
  });
  function formatPropsRequest(props) {
    const formatted = {
      form_structure: [
        {
          section_name: props.label,
          form_fields: [],
        },
      ],
    };
    return formatted;
  }
  const onSubmit = async (e) => {
    const formattedProps = formatPropsRequest(e);
    try {
      createSectionMutation(formattedProps, form_id);
    } catch (e) {
      console.error(e);
    }
  };
  return (
    <Box component="div" sx={styles.mainContainer}>
      <TextInput
        name="label"
        label="Nom de section"
        placeholder="Informations Personnelles"
        register={register}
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

export default FormAddSection;
