import { Typography } from "@mui/material";
import theme from "../../../style/theme";

const style = {
  fontWeight: "Medium",
  fontSize: 22,
  color: theme.palette.primary.main,
};

const Subtitle = ({ child }) => {
  return (
    <Typography component="h5" sx={style}>
      {child}
    </Typography>
  );
};

export default Subtitle;
