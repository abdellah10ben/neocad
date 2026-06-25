import ClassicContainer from "../../../layouts/containers/ClassicContainer";
import { Box } from "@mui/material";
import CardHeader from "../../../layouts/containers/CardHeader";
import AddButton from "../../../components/atoms/buttons/AddButton";
import SelectFormField from "../../../components/atoms/formFields/Select";
import CustomModal from "../../../layouts/containers/CustomModal";
import FormHeader from "../../../components/molecules/forms/FormHeader";
import { getNonParticipating } from "../../../utils/dataFormat";
import DetailsPopOverCompany from "../../../components/molecules/detailsPopOverCompany/DetailsPopOverCompany";
import DetailsLink from "../../../components/atoms/links/DetailsLink";
import TextButton from "../../../components/atoms/buttons/TextButton";

const ProjectCompanyView = ({
	project,
	register,
	handleSubmit,
	onSubmit,
	companiesList,
	handleClose,
	open,
	handleOpen,
}) => {
	//shows only the non-participants companies
	const availableCompaniesList = getNonParticipating(companiesList, project?.participant_companies);
	return (
		<>
			<ClassicContainer variant="classic">
				<CardHeader title={"Entreprises participantes"} tool={<AddButton onClick={handleOpen} />} />
				<br />
				<Box sx={styles.card}>
					{project?.participant_companies?.map((company) => (
						<DetailsLink key={company._id} modal={<DetailsPopOverCompany company={company} />}>
							{"- " + company.name}
						</DetailsLink>
					))}
				</Box>
			</ClassicContainer>
			<CustomModal open={open} handleClose={handleClose}>
				{availableCompaniesList[0] ? (
					<Box sx={styles.form}>
						<FormHeader title={"Ajouter une entreprise au projet"} handleClose={handleClose} />
						<SelectFormField
							name={"participant"}
							register={register}
							label={"Choisissez une entrprise de votre écosystème"}
							listItems={availableCompaniesList}
							required
						/>
						<TextButton onClick={handleSubmit(onSubmit)}>Valider</TextButton>
					</Box>
				) : (
					<p>Toutes les entreprises de votre écosystème sont déjà référencées dans ce chantier</p>
				)}
			</CustomModal>
		</>
	);
};

const styles = {
	card: {
		minWidth: "300px",
		height: "100%",
		marginTop: "auto",
		display: "flex",
		justifyContent: "flex-start",
		flexDirection: "column",
		alignItems: "flex-start",
	},
	form: {
		height: "180px",
		display: "flex",
		flexDirection: "column",
		justifyContent: "space-between",
		alignItems: "center",
	},
};

export default ProjectCompanyView;
