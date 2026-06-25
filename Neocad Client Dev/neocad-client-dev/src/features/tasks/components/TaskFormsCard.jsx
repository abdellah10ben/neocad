import ClassicContainer from "../../../layouts/containers/ClassicContainer";
import CardHeader from "../../../layouts/containers/CardHeader";
import { Box } from "@mui/material";
import Annotation from "../../../components/atoms/typographies/Annotation";
import FormStatus from "../../forms/components/FormStatus";
import theme from "../../../style/theme";

const TaskFormsCard = ({ task }) => {
  return (
    <ClassicContainer variant="classic">
      <CardHeader title={"Formulaires"} />
      <br />
      <Box sx={styles.body}>
        {task?.forms.length > 0 ? (
          <>
            {task?.forms.map((element) => (
              <Box sx={styles.mainBox}>
                <Annotation child={element?.name} />
                <FormStatus form={element} />
              </Box>
            ))}
          </>
        ) : (
          <p>Pas de formulaire assigné</p>
        )}
      </Box>
    </ClassicContainer>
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
  body: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "stretch",
    height: "100%",
    width: "100%",
  },
};

export default TaskFormsCard;
