import theme from "../../../style/theme";
import { Box } from "@mui/material";

const styles = {
  horizontal: {
    width: "100%",
    height: "3px",
    backgroundColor: theme.palette.primary.main,
    borderRadius: "10px",
  },
  vertical: {
    width: "3px",
    height: "100%",
    backgroundColor: theme.palette.primary.main,
    borderRadius: "10px",
  },
};

const SeparationLine = ({ variant }) => {
  return <Box component="span" sx={styles[variant]} />;
};

export default SeparationLine;
