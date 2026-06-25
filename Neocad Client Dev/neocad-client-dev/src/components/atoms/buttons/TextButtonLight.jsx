import { Button } from "@mui/material";
import theme from "../../../style/theme";

const TextButtonLight = ({ children, onClick }) => {
  return (
    <Button sx={style} variant="text" onClick={onClick}>
      {children}
    </Button>
  );
};

const style = {
  color: theme.palette.text.light,
};

export default TextButtonLight;
