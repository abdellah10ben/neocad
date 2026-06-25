import { Button } from "@mui/material";
import theme from "../../../style/theme";

const style = {
  color: theme.palette.primary.main,
  minWidth: "30px",
  width: "35px",
  "&:hover": {
    color: theme.palette.secondary.main,
  },
};

const CloseButton = ({ handleClose }) => {
  return (
    <Button type="button" variant="text" onClick={handleClose} sx={style}>
      X
    </Button>
  );
};

export default CloseButton;
