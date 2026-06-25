import { Box } from "@mui/material";
import FormTitle from "../../components/atoms/typographies/titles/FormTitle";

const styles = {
  mainContainer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    alignItems: "center",
  },
  tool: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  toolBox: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    minWidth: "9rem",
  },
};

const CardHeader = ({ title, tool, tools }) => {
  return (
    <Box sx={styles.mainContainer}>
      <FormTitle>{title}</FormTitle>
      {tool ? <Box sx={styles.tool}>{tool}</Box> : null}
      {tools ? <Box sx={styles.toolBox}>{tools}</Box> : null}
    </Box>
  );
};

export default CardHeader;
