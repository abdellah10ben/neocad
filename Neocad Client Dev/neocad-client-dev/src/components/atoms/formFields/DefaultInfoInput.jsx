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
const DefaultInfoInput = ({ defaultValue, label, name, register, multiline, fullwidth }) => {
	return (
		<TextField
			sx={style}
			defaultValue={defaultValue}
			label={label}
			name={name}
			{...register(name)}
			multiline={multiline}
			fullwidth={fullwidth?.toString()}
		/>
	);
};

export default DefaultInfoInput;
