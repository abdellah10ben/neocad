import theme from "../../../style/theme";
import WarningIcon from "@mui/icons-material/Warning";

const ColorPriorityLabel = ({ level }) => {
  const color = {
    5: theme.palette.severity.weak,
    4: theme.palette.severity.low,
    3: theme.palette.severity.mid,
    2: theme.palette.severity.severe,
    1: theme.palette.severity.critical,
  };
  return (
    <WarningIcon
      sx={{ color: color[level], padding: "5px" }}
      fontSize={"large"}
    />
  );
};

export default ColorPriorityLabel;
