import ClassicContainer from "../../../layouts/containers/ClassicContainer";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
} from "@mui/material";
import Description from "../../../components/atoms/typographies/Description";
import theme from "../../../style/theme";
import Tag from "../../../components/atoms/labels/Tag";
import { useToggle } from "../../../hooks/useToggle";
import CustomModal from "../../../layouts/containers/CustomModal";
import FormHeader from "../../../components/molecules/forms/FormHeader";
import { getCorrespondingColor } from "../../../utils/dataFormat";
import FormAddField from "./FormAddField";
import { useState } from "react";
import { ListBoxComponent } from "@syncfusion/ej2-react-dropdowns";
import CardHeader from "../../../layouts/containers/CardHeader";
import ArrowForwardIosSharpIcon from "@mui/icons-material/ArrowForwardIosSharp";
import TextButtonLight from "../../../components/atoms/buttons/TextButtonLight";
import FormAddSection from "./FormAddSection";
import EditButton from "../../../components/atoms/buttons/EditButton";

const FormFieldsDisplayCard = ({ form }) => {
  const [isOpenAddSection, setIsOpenAddSection] = useToggle();
  const [isOpen, setIsOpen] = useToggle();
  const [chosenSection, setChosenSection] = useState(null);

  const [editMode, setEditMode] = useToggle();
  const fields = { text: "label" };
  //close the other panels of accordion when another is open
  const [indexExpanded, setIndexExpanded] = useState(null);
  function handleChangeAccordion(index) {
    if (indexExpanded === index) {
      setIndexExpanded(null);
    } else {
      setIndexExpanded(index);
    }
  }
  function handleOpenAddForm(index) {
    console.log(index, "index");
    setIsOpen();
    setChosenSection(index);
  }
  const listTemplate = (data) => (
    <Box component="div" sx={styles.listItem}>
      <span>{data.label}</span>
      <Tag colors={getCorrespondingColor(data.field_type)}>
        {data.field_type}
      </Tag>
    </Box>
  );
  return (
    <>
      <ClassicContainer variant="classic">
        <CardHeader
          title={"Champs du formulaire"}
          tool={
            <Box sx={styles.toolbox}>
              {editMode ? (
                <TextButtonLight onClick={setIsOpenAddSection}>
                  + Ajouter une section
                </TextButtonLight>
              ) : null}
              <EditButton onClick={() => setEditMode()} />
            </Box>
          }
        />
        <br />
        <Box component="div" sx={styles.mainContainer}>
          {form?.form_structure.map((section, index) => (
            <Box
              component="div"
              sx={styles.fieldCategoryContainer}
              key={section._id}
            >
              <Accordion
                expanded={indexExpanded === index}
                onChange={() => handleChangeAccordion(index)}
              >
                <AccordionSummary
                  expandIcon={<ArrowForwardIosSharpIcon />}
                  aria-controls="panel1a-content"
                  id="panel1a-header"
                >
                  <Box component="div" sx={styles.fieldCategoryLabel}>
                    <Description child={section.section_name} />
                    {editMode ? (
                      <TextButtonLight
                        onClick={() => handleOpenAddForm(section)}
                      >
                        + Ajouter un champs
                      </TextButtonLight>
                    ) : null}
                  </Box>
                </AccordionSummary>
                <AccordionDetails>
                  <ListBoxComponent
                    dataSource={section.form_fields}
                    allowDragAndDrop="true"
                    fields={fields}
                    itemTemplate={listTemplate}
                  />
                </AccordionDetails>
              </Accordion>
            </Box>
          ))}
        </Box>
      </ClassicContainer>
      <CustomModal handleClose={setIsOpen} open={isOpen}>
        <FormHeader title={"Ajouter un champs"} handleClose={setIsOpen} />
        <FormAddField
          handleClose={setIsOpen}
          section_id={chosenSection?._id}
          template={form}
        />
      </CustomModal>
      <CustomModal handleClose={setIsOpenAddSection} open={isOpenAddSection}>
        <FormHeader
          title={"Ajouter une section"}
          handleClose={setIsOpenAddSection}
        />
        <FormAddSection handleClose={setIsOpenAddSection} form_id={form._id} />
      </CustomModal>
    </>
  );
};

const styles = {
  fieldContainer: {
    padding: "5px",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  mainContainer: {
    background: theme.palette.enhancedContainer.main,
    display: "flex",
    flexDirection: "column",
    width: "100%",
    border: "solid 1px lightgrey",
  },
  fieldCategoryContainer: {
    display: "flex",
    flexDirection: "column",
    padding: "3px",
  },
  fieldCategoryLabel: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "15px",
    justifyContent: "space-between",
    paddingBottom: "5px",
  },
  listItem: {
    display: "flex",
    flexDirection: "row",
    padding: "5px",
    justifyContent: "space-between",
    alignItems: "center",
  },
  toolbox: {
    display: "flex",
    gap: "15px",
  },
};

export default FormFieldsDisplayCard;
