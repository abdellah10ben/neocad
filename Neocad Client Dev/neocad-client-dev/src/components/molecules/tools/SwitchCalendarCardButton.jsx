import theme from "../../../style/theme";
import { Button, ButtonGroup } from "@mui/material";
import ViewModuleIcon from "@mui/icons-material/ViewModule";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";

const SwitchCalendarCardButton = ({ calendarView, handleCalendarView }) => {
  return (
    <ButtonGroup variant={"contained"}>
      <Button
        onClick={() => handleCalendarView(false)}
        sx={calendarView ? styles.button : styles.focused}
      >
        <ViewModuleIcon />
      </Button>
      <Button
        onClick={() => handleCalendarView(true)}
        sx={calendarView ? styles.focused : styles.button}
      >
        <CalendarMonthIcon />
      </Button>
    </ButtonGroup>
  );
};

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

export default SwitchCalendarCardButton;
