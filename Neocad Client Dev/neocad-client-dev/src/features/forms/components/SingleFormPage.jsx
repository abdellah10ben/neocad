import FullPageHeader from "../../../layouts/containers/FullPageHeader";
import FormFieldsDisplayCard from "./FormFieldsDisplayCard";
import { Grid } from "@mui/material";
import { useCurrentProjectState } from "../../../store/currentProjectStore";
import FormPreview from "./FormPreview";
import FormAssignationRecap from "./FormAssignationRecap";
import TextButton from "../../../components/atoms/buttons/TextButton";
import { useToggle } from "../../../hooks/useToggle";
import CustomModal from "../../../layouts/containers/CustomModal";
import TemplateFormAdd from "./TemplateFormAdd";
import FormHeader from "../../../components/molecules/forms/FormHeader";
import { useFormData } from "../hooks/useFormsUserData";
import { useParams } from "react-router-dom";
import Loader from "../../../components/atoms/icons/Loader";

const SingleFormPage = () => {
  const { currentProject } = useCurrentProjectState();
  const { id: formId } = useParams();
  const [isOpen, setIsOpen] = useToggle(false);
  const { form, isLoading } = useFormData(formId);
  console.log(form, "form");
  if (isLoading) {
    return <Loader />;
  }
  return (
    <>
      <FullPageHeader
        title={`Formulaire: ${form?.name}`}
        tools={
          <TextButton onClick={setIsOpen}>Dupliquer le template</TextButton>
        }
        withReturn={`/projects/${currentProject?._id}/forms`}
      />
      <Grid
        container
        spacing={3}
        sx={{ alignItems: "stretch", flexDirection: "row" }}
      >
        <Grid
          item
          container
          sx={{ flexDirection: "column" }}
          spacing={3}
          xs={5}
        >
          <Grid item>
            <FormFieldsDisplayCard form={form} />
          </Grid>
          {/*<Grid item><FormAssignationRecap form={form} /></Grid>*/}
        </Grid>
        <Grid item xs={7}>
          <FormPreview form={form} />
        </Grid>
      </Grid>
      <CustomModal handleClose={setIsOpen} open={isOpen}>
        <FormHeader title={"Dupliquer le template"} handleClose={setIsOpen} />
        <TemplateFormAdd handleClose={setIsOpen} duplicatedForm={form} />
      </CustomModal>
    </>
  );
};

export default SingleFormPage;
