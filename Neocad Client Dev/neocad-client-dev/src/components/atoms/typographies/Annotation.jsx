import { Typography } from "@mui/material";
import theme from "../../../style/theme";

const style = {
  fontWeight: "light",
  fontSize: ".8em",
  color: theme.palette.text.light,
};

const Annotation = ({ child }) => {
  return <Typography sx={style}>{child}</Typography>;
};

export default Annotation;
