import { Box, Typography } from "@mui/material";
import FormButtons from "../../../components/molecules/forms/FormButtons";
import UniqueField from "../../../layouts/containers/UniqueField";
import CustomCheckbox from "../../../components/atoms/formFields/CustomCheckbox";
import TextInput from "../../../components/atoms/formFields/TextInput";
import { useCurrentUserState } from "../../../store/currentUserStore";
import SelectFormField from "../../../components/atoms/formFields/Select";

const CompanyFormView = ({
	companyTypes,
	defaultNewCompanyValues,
	control,
	reset,
	handleSubmit,
	onSubmit,
	register,
}) => {
	const { currentUser } = useCurrentUserState();
	return (
		<Box component="div" sx={styles.formContainer}>
			<Box component="div" sx={styles.inputFormContainer}>
				<UniqueField>
					<TextInput
						register={register}
						label={"Nom"}
						placeholder={"Construction SARL"}
						name={"name"}
						required={true}
					/>
				</UniqueField>
				<UniqueField>
					<TextInput
						register={register}
						label={"Siret"}
						placeholder={"00000000000000"}
						name={"siret"}
						required={true}
					/>
				</UniqueField>
				<UniqueField>
					<SelectFormField
						defaultValue={""}
						label="Type d'entreprise"
						name="company_type"
						register={register}
						listItems={companyTypes}
						required
					/>
				</UniqueField>
				<UniqueField>
					<Typography>Modules autorisés :</Typography>
					{currentUser?.access?.map((element) => {
						return <CustomCheckbox key={element._id} name={element.name} _id={element._id} control={control} />;
					})}
				</UniqueField>
			</Box>
			<FormButtons
				onClickReset={() => {
					reset(defaultNewCompanyValues);
				}}
				onClickSubmit={handleSubmit(onSubmit)}
			/>
		</Box>
	);
};

const styles = {
	formContainer: {
		padding: "10px",
		display: "flex",
		flexDirection: "column",
		justifyContent: "space-between",
		alignContent: "center",
		width: "100%",
	},
	inputFormContainer: {
		width: "90%",
		display: "flex",
		flexDirection: "column",
		paddingBottom: "5px",
	},
};

export default CompanyFormView;
