import { Box } from "@mui/material";
import TextInput from "../../../components/atoms/formFields/TextInput";
import UniqueField from "../../../layouts/containers/UniqueField";
import FormButtons from "../../../components/molecules/forms/FormButtons";
import SelectFormField from "../../../components/atoms/formFields/Select";
import TwoFieldsRow from "../../../layouts/containers/TwoFieldsRow";

const CollaboratorFormView = ({ onSubmit, userRoles, register, handleSubmit, reset, defaultNewCollaboratorValues }) => {
	return (
		<Box component="div" sx={styles.formContainer}>
			<Box component="div" sx={styles.inputFormContainer}>
				<TwoFieldsRow
					firstChild={
						<TextInput
							label="Nom"
							name="lastname"
							register={register}
							required={true}
							placeholder={"Dupont"}
							id={"input-collaborator-lastname"}
						/>
					}
					secondChild={
						<TextInput
							label="Prénom"
							name="firstname"
							register={register}
							required={true}
							placeholder={"Jean"}
							id={"input-collaborator-firstname"}
						/>
					}
				/>
				<UniqueField>
					<TextInput
						label="Email"
						name="email"
						register={register}
						required={true}
						placeholder={"email@email.com"}
						id={"input-collaborator-email"}
					/>
				</UniqueField>
				<UniqueField>
					<SelectFormField
						defaultValue={userRoles?.[0] ? userRoles?.[0]?._id : ""}
						label="Role"
						name="role"
						register={register}
						listItems={userRoles ? userRoles : []}
						required
					/>
				</UniqueField>
			</Box>
			<FormButtons onClickReset={() => reset(defaultNewCollaboratorValues)} onClickSubmit={handleSubmit(onSubmit)} />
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
	},
	inputFormContainer: {
		display: "flex",
		flexDirection: "column",
	},
};

export default CollaboratorFormView;
