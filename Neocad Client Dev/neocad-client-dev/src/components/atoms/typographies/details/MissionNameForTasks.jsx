import { Box, Typography } from "@mui/material";
import theme from "../../../../style/theme";

const styles = {
  box: {
    margin: "5px",
    backgroundColor: theme.palette.secondary.main,
    padding: "4px",
    borderRadius: "3px",
  },
  typo: {
    fontWeight: "medium",
    fontSize: 10,
    color: theme.palette.primary.main,
  },
};

const MissionNameForTasks = ({ children }) => {
  return (
    <Box component="div" sx={styles.box}>
      <Typography sx={styles.typo}>{children}</Typography>
    </Box>
  );
};

export default MissionNameForTasks;
