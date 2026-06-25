import { Controller } from "react-hook-form";
import { FormControlLabel, Checkbox } from "@mui/material";
import theme from "../../../style/theme";

const style = {
	color: theme.palette.primary.main,
	"&.Mui-checked": {
		color: theme.palette.secondary.main,
	},
	"&:hover": {
		color: theme.palette.secondary.main,
	},
};

const CustomCheckbox = ({ name, control, _id }) => {
	return (
		<FormControlLabel
			control={
				<Controller
					name={name}
					render={({ field: props }) => {
						return (
							<Checkbox checked={props.value ?? false} onChange={(e) => props.onChange(e.target.checked)} sx={style} />
						);
					}}
					control={control}
				/>
			}
			label={name}
			key={_id}
		/>
	);
};

export default CustomCheckbox;
