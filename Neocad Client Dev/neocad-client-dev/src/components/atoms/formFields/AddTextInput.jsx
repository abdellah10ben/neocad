import { Box, TextField } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useState } from "react";

function AddTextInput({ handleSubmit, placeholder }) {
	const [value, setValue] = useState("");
	return (
		<Box
			component="form"
			onSubmit={(e) => {
				e.preventDefault();
				handleSubmit(value);
				setValue("");
			}}
			sx={{ display: "flex", alignItems: "flex-end", width: "100%" }}>
			<TextField
				id="input-with-sx"
				placeholder={placeholder}
				defaultValue=""
				sx={{ flex: 1 }}
				variant="standard"
				value={value}
				onKeyDown={(e) => {
					e.stopPropagation();
				}}
				onChange={({ target }) => setValue(target.value)}
			/>
			<AddIcon
				onClick={() => {
					handleSubmit(value);
					setValue("");
				}}
				sx={{ ml: 1, my: 0.5, cursor: "pointer" }}
			/>
		</Box>
	);
}

export default AddTextInput;
