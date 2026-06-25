import * as React from "react";
import TextField from "@mui/material/TextField";
import theme from "../../../style/theme";

const style = {
  "& fieldset": {
    borderColor: theme.palette.primary.main,
  },
  width: "100%",
};

const DatePicker = ({ label, defaultValue, register, name }) => {
  return (
    <TextField
      id="datetime-name"
      label={label}
      type="datetime-local"
      defaultValue={defaultValue}
      InputLabelProps={{
        shrink: true,
      }}
      {...register(name)}
      sx={style}
    />
  );
};

export default DatePicker;
