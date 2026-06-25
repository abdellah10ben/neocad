import { Controller } from "react-hook-form";
import { FormControlLabel, Radio, RadioGroup } from "@mui/material";
import theme from "../../../style/theme";

const style = {
	color: theme.palette.primary.main,
	"&.Mui-checked": {
		color: theme.palette.secondary.main,
	},
};

const RadioButtonGroup = ({ name, list, control }) => {
	return (
		<Controller
			control={control}
			name={name}
			render={({ field }) => (
				<RadioGroup row {...field}>
					{list?.map((element) => {
						return (
							<FormControlLabel
								control={<Radio key={element._id} sx={style} />}
								label={element.name}
								value={element._id}
								key={element._id}
							/>
						);
					})}
				</RadioGroup>
			)}
		/>
	);
};

export default RadioButtonGroup;
