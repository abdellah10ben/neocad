import ClassicContainer from "../../../layouts/containers/ClassicContainer";
import CardHeader from "../../../layouts/containers/CardHeader";
import { Box } from "@mui/material";
import Description from "../../../components/atoms/typographies/Description";
import CustomModal from "../../../layouts/containers/CustomModal";
import FormHeader from "../../../components/molecules/forms/FormHeader";
import FormAssignToTask from "./FormAssignToTask";
import { useToggle } from "../../../hooks/useToggle";
import TextButton from "../../../components/atoms/buttons/TextButton";
import { StatusIcon } from "../../../components/atoms/icons/StatusIcon";

const FormAssignationRecap = ({ form }) => {
  const [isOpen, setIsOpen] = useToggle(false);
  return (
    <>
      <ClassicContainer variant="classic">
        <CardHeader
          title={"Tâches assignées"}
          tool={
            <TextButton onClick={setIsOpen} type="button">
              Assigner à une tâche
            </TextButton>
          }
        />
        <br />
        {form.tasks_id.map((task) => (
          <Box component="div" sx={styles.taskContainer} key={task._id}>
            <StatusIcon task={task} />
            <Description child={`- ${task?.name}`} />
          </Box>
        ))}
      </ClassicContainer>
      <CustomModal handleClose={setIsOpen} open={isOpen}>
        <FormHeader title="Assigner à des tâches" handleClose={setIsOpen} />
        <FormAssignToTask form={form} handleClose={setIsOpen} />
      </CustomModal>
    </>
  );
};

const styles = {
  taskContainer: {
    display: "flex",
    gap: "10px",
  },
};

export default FormAssignationRecap;
