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

const PasswordInput = ({ id, register, required, validation }) => {
	return (
		<TextField
			type="password"
			id={id}
			label={"Mot de passe"}
			name={"password"}
			placeholder={"Mot de passe très secret"}
			{...register("password", { validation })}
			sx={style}
			required={required}
		/>
	);
};

export default PasswordInput;
