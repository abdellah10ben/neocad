import AccessTimeIcon from "@mui/icons-material/AccessTime";
import WarningIcon from "@mui/icons-material/Warning";
import TaskIcon from "@mui/icons-material/Task";
import theme from "../../../style/theme";

const FormStatus = ({ form }) => {
  if (form?.is_completed && form?.is_validated) {
    return <TaskIcon sx={styles.validated} fontsize={"small"} />;
  } else if (form?.is_completed && !form?.is_validated) {
    return <AccessTimeIcon sx={styles.pending} fontsize={"small"} />;
  } else {
    return <WarningIcon sx={styles.required} fontsize={"small"} />;
  }
};

const styles = {
  required: {
    color: theme.palette.red,
  },
  pending: {
    color: theme.palette.orange,
  },
};

export default FormStatus;
