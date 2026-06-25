import { Typography } from "@mui/material";
import theme from "../../../style/theme";

const style = {
  fontWeight: "bold",
  fontSize: 16,
  color: theme.palette.primary.main,
};

const Reminder = ({ children }) => {
  return (
    <Typography variant={"h3"} sx={style}>
      {children}
    </Typography>
  );
};

export default Reminder;
