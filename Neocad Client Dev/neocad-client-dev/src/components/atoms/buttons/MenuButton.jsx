import { Button } from "@mui/material";
import theme from "../../../style/theme";

const styles = {
  sidebar: {
    color: "white",
    backgroundColor: theme.palette.primary.main,
    width: "100%",
    height: "50px",
    borderRadius: 0,
    "&:hover": {
      backgroundColor: theme.palette.secondary.main,
      color: theme.palette.primary.main,
    },
    "&:focus": {
      backgroundColor: theme.palette.secondary.main,
      color: theme.palette.primary.main,
    },
  },
  sidebarfocus: {
    width: "100%",
    height: "50px",
    borderRadius: 0,
    backgroundColor: theme.palette.secondary.main,
    color: theme.palette.primary.main,
    "&:hover": {
      backgroundColor: theme.palette.secondary.main,
      color: theme.palette.primary.main,
    },
  },
  profile: {
    color: theme.palette.primary.main,
    borderRadius: 0,
    width: "auto",
    padding: "10px",
    "&:hover": {
      borderBottom: "solid 2px",
      borderColor: theme.palette.primary.main,
    },
  },
};

const MenuButton = ({ onClick, child, value, variant }) => {
  return (
    <Button sx={styles[variant]} type="button" value={value} onClick={onClick}>
      {child}
    </Button>
  );
};

export default MenuButton;
