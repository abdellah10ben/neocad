import ScheduleIcon from "@mui/icons-material/Schedule";
import { Box } from "@mui/material";
import theme from "../../../style/theme";

const PendingIconColored = ({ variant }) => {
  const styles = {
    onTime: {
      color: theme.palette.severity.weak,
    },
    almostTime: {
      color: theme.palette.severity.mid,
    },
    late: {
      color: theme.palette.severity.critical,
    },
    mainContainer: {
      paddingRight: "5px",
      display: "flex",
      justifyContent: "center",
      alignItem: "center",
    },
  };
  return (
    <Box component="div" sx={styles.mainContainer}>
      <ScheduleIcon sx={styles[variant]} />
    </Box>
  );
};

export default PendingIconColored;
