import FormButtons from "../../../components/molecules/forms/FormButtons";
import { useForm } from "react-hook-form";
import Loader from "../../../components/atoms/icons/Loader";
import { useUserTasks } from "../../../hooks/useUserTasks";
import { ListViewComponent } from "@syncfusion/ej2-react-lists";
import { Box } from "@mui/material";
import "./formAssign.css";
import { toast } from "react-toastify";
import { useRef } from "react";
import { getNonParticipating } from "../../../utils/dataFormat";

const FormAssignToTask = ({ form, handleClose }) => {
  const { handleSubmit } = useForm();
  const { tasks, isLoading } = useUserTasks();

  const tasksToDisplay = tasks
    ? getNonParticipating(tasks, form?.tasks_id)
    : [];
  const listRef = useRef(null);

  if (isLoading) return <Loader />;
  const onSubmit = async () => {
    try {
      if (listRef) {
        //TODO post request
        const { data } = listRef.current.getSelectedItems();
        console.log(data);
      }
      handleClose();
      return toast.success("Formulaires assignés");
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <>
      <Box component="div" sx={styles.containerListbox}>
        <ListViewComponent
          ref={(l) => (listRef.current = l)}
          id={"form-assign-to-tasks"}
          showCheckBox={true}
          dataSource={tasksToDisplay}
          fields={{ text: "name", groupBy: "mission_id.name" }}
          checkBoxPosition="Right"
        />
      </Box>
      <br />
      <FormButtons
        onClickSubmit={handleSubmit(onSubmit)}
        onClickReset={() => listRef.current.uncheckAllItems()}
      />
    </>
  );
};

const styles = {
  containerListbox: {
    width: "100%",
    display: "flex",
    border: "solid 1px lightgrey",
    alignContent: "center",
    justifyContent: "center",
    overflow: "auto",
    maxHeight: "90vh",
  },
};

export default FormAssignToTask;
