import { Box } from "@mui/material";
import FormTitle from "../../atoms/typographies/titles/FormTitle";
import Description from "../../atoms/typographies/Description";

const styles = {
	userContainer: {
		display: "flex",
		flexDirection: "row",
		width: "100%",
		padding: "5px",
	},
};

const DetailsPopOverCompanyView = ({ companyDetails, companyUsers }) => {
	return (
		<Box component="div">
			<FormTitle>{companyDetails.name + " détails"}</FormTitle>
			<br />
			{companyUsers?.length > 0 ? (
				companyUsers.map((element) => (
					<Box component="div" sx={styles.userContainer} key={element._id}>
						<Description child={"- " + element.firstname + " " + element.lastname + " - " + element.email} />
					</Box>
				))
			) : (
				<Description child={"Aucun utilisateur renseigné dans cette entreprise"} />
			)}
		</Box>
	);
};

export default DetailsPopOverCompanyView;
