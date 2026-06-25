import FullPageHeader from "../../../layouts/containers/FullPageHeader";
import AddButton from "../../../components/atoms/buttons/AddButton";
import { useToggle } from "../../../hooks/useToggle";
import ModuleDashboardLayer from "../../../layouts/wrappers/ModuleDashboardLayer";
import CustomModal from "../../../layouts/containers/CustomModal";
import FormHeader from "../../../components/molecules/forms/FormHeader";
import FormsTemplatesCard from "./FormsTemplatesCard";
import CardsDisplayWrapper from "../../../layouts/wrappers/CardsDisplayWrapper";
import TemplateFormAdd from "./TemplateFormAdd";
import { useFormsUserData } from "../hooks/useFormsUserData";
import { useCurrentProjectState } from "../../../store/currentProjectStore";
import Loader from "../../../components/atoms/icons/Loader";

const FormsDisplay = () => {
  const { currentProject } = useCurrentProjectState();
  const [isOpen, setIsOpen] = useToggle(false);
  const { forms, isLoading } = useFormsUserData(currentProject?._id);
  if (isLoading) {
    return <Loader />;
  }
  return (
    <>
      <FullPageHeader
        title={"Mes formulaires"}
        tools={
          <AddButton withLabel={"Nouveau formulaire"} onClick={setIsOpen} />
        }
      />
      <ModuleDashboardLayer
        body={
          <CardsDisplayWrapper
            cards={forms.map((form) => (
              <FormsTemplatesCard form={form} key={form._id} />
            ))}
            numberPerRow={5}
          />
        }
      />
      <CustomModal handleClose={setIsOpen} open={isOpen}>
        <FormHeader
          title={"Ajouter un nouveau template"}
          handleClose={setIsOpen}
        />
        <TemplateFormAdd handleClose={setIsOpen} />
      </CustomModal>
    </>
  );
};

export default FormsDisplay;
