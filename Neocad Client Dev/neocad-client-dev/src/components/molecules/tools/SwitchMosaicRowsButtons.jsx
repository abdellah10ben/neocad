import ViewListIcon from "@mui/icons-material/ViewList";
import ViewModuleIcon from "@mui/icons-material/ViewModule";
import { Button, ButtonGroup } from "@mui/material";
import theme from "../../../style/theme";

const styles = {
  button: {
    padding: "10px",
    backgroundColor: theme.palette.primary.main,
  },
  focused: {
    padding: "10px",
    color: theme.palette.primary.main,
    backgroundColor: theme.palette.secondary.main,
  },
};

const SwitchMosaicRowsButtons = ({ mosaicView, setMosaicView }) => {
  const handleClickMosaicView = () => {
    setMosaicView(true);
  };
  return (
    <ButtonGroup variant={"contained"}>
      <Button
        onClick={() => setMosaicView(false)}
        sx={mosaicView ? styles.button : styles.focused}
      >
        <ViewListIcon />
      </Button>
      <Button
        onClick={handleClickMosaicView}
        sx={mosaicView ? styles.focused : styles.button}
      >
        <ViewModuleIcon />
      </Button>
    </ButtonGroup>
  );
};

export default SwitchMosaicRowsButtons;
