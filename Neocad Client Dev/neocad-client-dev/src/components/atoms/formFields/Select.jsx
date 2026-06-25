import { MenuItem, TextField } from "@mui/material";

import theme from "../../../style/theme";
import AddTextInput from "./AddTextInput";

const style = {
	width: "100%",
	"& fieldset": {
		borderColor: theme.palette.primary.main,
	},
};

const SelectFormField = ({
	withAddInput,
	handleSubmit,
	listItems,
	name,
	register,
	value,
	label,
	required,
	disabled,
	defaultValue,
	setState,
}) => {
	return (
		<TextField
			label={label}
			sx={style}
			required={required}
			select
			{...register(name)}
			defaultValue={defaultValue}
			value={value}
			disabled={disabled}
			onChange={setState}>
			{listItems
				? listItems?.map((element) => (
						<MenuItem key={element._id} value={element._id}>
							{element.name ? element.name : `${element?.firstname} ${element?.lastname}`}
						</MenuItem>
				  ))
				: null}
			{withAddInput && listItems?.length > 0 && (
				<MenuItem>
					<AddTextInput placeholder={"Ajouter"} handleSubmit={handleSubmit} />
				</MenuItem>
			)}
		</TextField>
	);
};

export default SelectFormField;
