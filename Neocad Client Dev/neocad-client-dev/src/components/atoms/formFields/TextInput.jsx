import { TextField } from "@mui/material";
import theme from "../../../style/theme";

const style = {
  width: "100%",
  "& fieldset": {
    borderColor: theme.palette.primary.main,
  },
  "& label.Mui-focused": {
    color: theme.palette.secondary.main,
  },
  "& .MuiOutlinedInput-root": {
    "&:hover fieldset": {
      borderColor: theme.palette.secondary.main,
    },
    "&.Mui-focused fieldset": {
      borderColor: theme.palette.secondary.main,
    },
  },
};

const TextInput = ({
  id,
  name,
  label,
  placeholder,
  register,
  required,
  multiline,
  disabled,
}) => {
  return (
    <TextField
      type="text"
      id={id}
      label={label}
      name={name}
      placeholder={placeholder}
      {...register(name)}
      sx={style}
      required={required}
      multiline={!!multiline}
      rows={multiline}
      disabled={disabled}
    />
  );
};

export default TextInput;
