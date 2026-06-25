import { Typography } from "@mui/material";
import theme from "../../../style/theme";

const Description = ({ child, color }) => {
  const style = {
    fontWeight: "light",
    color: color ? color : theme.palette.text.light,
    fontSize: "1em",
  };
  return <Typography sx={style}>{child}</Typography>;
};

export default Description;
