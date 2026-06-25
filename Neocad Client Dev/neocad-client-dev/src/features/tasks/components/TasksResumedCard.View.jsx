import ClassicContainer from "../../../layouts/containers/ClassicContainer";
import CardHeader from "../../../layouts/containers/CardHeader";
import AddButton from "../../../components/atoms/buttons/AddButton";
import { useState } from "react";
import CustomModal from "../../../layouts/containers/CustomModal";
import AddTaskForm from "./AddTaskForm";
import FormHeader from "../../../components/molecules/forms/FormHeader";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Annotation from "../../../components/atoms/typographies/Annotation";
import Reminder from "../../../components/atoms/typographies/Reminder";
import ColorPriorityLabel from "../../../components/atoms/labels/ColorPriorityLabel";
import Description from "../../../components/atoms/typographies/Description";
import DetailsPopOverCompany from "../../../components/molecules/detailsPopOverCompany/DetailsPopOverCompany";
import DetailsLink from "../../../components/atoms/links/DetailsLink";
import { StatusIcon } from "../../../components/atoms/icons/StatusIcon";
import RelatedTaskForm from "./RelatedTaskForm";
import { useToggle } from "../../../hooks/useToggle";
import ClassicLink from "../../../components/atoms/links/ClassicLink";
import { useCurrentProjectState } from "../../../store/currentProjectStore";

const TasksResumedCardView = ({ mission, tasks, mainTask }) => {
  const { currentProject } = useCurrentProjectState();
  // hook and function to open and close the popOver to add tasks
  const [isOpen, setIsOpen] = useToggle(false);
  //close the other panels of accordion when another is open
  const [indexExpanded, setIndexExpanded] = useState(null);
  function handleChangeAccordion(index) {
    if (indexExpanded === index) {
      setIndexExpanded(null);
    } else {
      setIndexExpanded(index);
    }
  }
  return (
    <>
      <ClassicContainer variant="classic">
        <CardHeader
          title={"Tâches associées"}
          tool={<AddButton onClick={setIsOpen} />}
        />
        <br />
        <Box component="div" sx={styles.accordion}>
          {tasks[0] ? (
            tasks?.map((element, index) => (
              <Accordion
                key={element._id}
                expanded={indexExpanded === index}
                onChange={() => handleChangeAccordion(index)}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon />}
                  aria-controls="panel1a-content"
                  id="panel1a-header"
                >
                  <Box component="div" sx={styles.accordionSummary}>
                    <StatusIcon task={element} />
                    <Reminder>{element.name}</Reminder>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={{ margin: 0 }}>
                  <Box component="div" sx={styles.accordionBody}>
                    <Box component="div" sx={styles.details}>
                      <Annotation child={element.description} />
                      {element.assigned_to_companies[0] ? (
                        element.assigned_to_companies.map((el) => (
                          <DetailsLink
                            key={el._id}
                            modal={<DetailsPopOverCompany company={el} />}
                          >
                            {el.name}
                          </DetailsLink>
                        ))
                      ) : (
                        <Annotation child={"Assignée à aucune entreprise"} />
                      )}
                      {element.assigned_to_users[0] ? (
                        <Annotation
                          child={`Assigné à ${element.assigned_to_users
                            .map((e) => e.firstname + " " + e.lastname)
                            .join(", ")}`}
                        />
                      ) : (
                        <Annotation child={"Assignée à personne"} />
                      )}
                      {element.is_validated ? (
                        <Annotation
                          child={`Validé par ${element.validated_by.firstname} ${element.validated_by.lastname}`}
                        />
                      ) : null}
                    </Box>
                    <Box component="div" sx={styles.priority}>
                      {element.priority_id && (
                        <ColorPriorityLabel
                          level={element.priority_id.position}
                        />
                      )}
                      <ClassicLink
                        color={"primary"}
                        href={`/projects/${currentProject?._id}/tasks/${element?._id}`}
                        underline
                      >
                        Voir plus
                      </ClassicLink>
                    </Box>
                  </Box>
                </AccordionDetails>
              </Accordion>
            ))
          ) : (
            <Description child={"Pas de tâches associées"} />
          )}
        </Box>
      </ClassicContainer>
      <CustomModal handleClose={setIsOpen} open={isOpen}>
        {" "}
        <>
          <FormHeader
            title={mainTask ? "Lier une tâche " : "Ajouter une tâche"}
            handleClose={setIsOpen}
          />
          {mainTask ? (
            <RelatedTaskForm task={mainTask} handleClose={setIsOpen} />
          ) : (
            <AddTaskForm mission={mission} handleClose={setIsOpen} />
          )}
        </>
      </CustomModal>
    </>
  );
};

const styles = {
  accordion: {
    width: "100%",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    padding: 0,
    margin: 0,
  },
  accordionSummary: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    padding: 0,
    margin: 0,
  },
  details: {
    display: "flex",
    flexDirection: "column",
    width: "80%",
  },
  priority: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  },
  accordionBody: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
};

export default TasksResumedCardView;
