import { Autocomplete } from "@mui/material";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import Checkbox from "@mui/material/Checkbox";
import TextField from "@mui/material/TextField";
import theme from "../../../style/theme";

const SelectMultiple = ({
  listItems,
  label,
  setSelectedOptions,
  noOptionsText,
  defaultValue,
}) => {
  const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
  const checkedIcon = <CheckBoxIcon fontSize="small" />;

  const handleChange = (event, value) => setSelectedOptions(value);
  return (
    <Autocomplete
      multiple
      limitTags={3}
      disableCloseOnSelect
      noOptionsText={noOptionsText}
      getOptionLabel={(option) =>
        option.name ? option.name : option.firstname + " " + option.lastname
      }
      isOptionEqualToValue={(option, value) => option._id === value._id}
      defaultValue={defaultValue ? defaultValue : []}
      onChange={handleChange}
      renderOption={(props, option, { selected }) => (
        <li {...props}>
          <Checkbox
            icon={icon}
            checkedIcon={checkedIcon}
            style={{ marginRight: 8 }}
            checked={selected}
          />
          {option.name ? option.name : option.firstname + " " + option.lastname}
        </li>
      )}
      sx={style}
      options={listItems}
      renderInput={(params) => <TextField {...params} label={label} />}
    />
  );
};

const style = {
  minWidth: "100%",
  maxWidth: 300,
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

export default SelectMultiple;
