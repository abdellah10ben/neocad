import DefaultInfoInput from "../../../atoms/formFields/DefaultInfoInput";
import { Box } from "@mui/material";
import UniqueField from "../../../../layouts/containers/UniqueField";

const style = {
	width: "100%",
	display: "flex",
	flexDirection: "row",
	justifyContent: "space-around",
	flexWrap: "wrap",
	padding: "10px",
};

const DisplayToFormView = ({ dataArray, register, disabled }) => {
	return (
		<Box sx={style}>
			{dataArray?.map((element, i) => (
				<UniqueField key={i}>
					<DefaultInfoInput
						key={i}
						register={register}
						name={element[0]}
						defaultValue={element[1]}
						label={element[0]}
						disabled={disabled}
					/>
				</UniqueField>
			))}
		</Box>
	);
};
export default DisplayToFormView;
