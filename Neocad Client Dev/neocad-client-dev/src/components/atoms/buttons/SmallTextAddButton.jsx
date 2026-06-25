import { Button } from "@mui/material";
import theme from "../../../style/theme";

const style = {
  color: theme.palette.primary.main,
  height: "10px",
  minWidth: "10px",
  width: "10px",
  "&:hover": {
    color: theme.palette.secondary.main,
  },
  marginRight: "3px",
};
const SmallTextAddButton = ({ onClick }) => {
  return (
    <Button type="button" variant="text" onClick={onClick} sx={style}>
      +
    </Button>
  );
};

export default SmallTextAddButton;
