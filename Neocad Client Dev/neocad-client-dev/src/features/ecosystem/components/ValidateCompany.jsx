import { useEffect, useState } from "react";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import TextButton from "../../../components/atoms/buttons/TextButton";
import FormHeader from "../../../components/molecules/forms/FormHeader";
import { useToggle } from "../../../hooks/useToggle";
import CustomModal from "../../../layouts/containers/CustomModal";
import SireneAPI from "../../../services/sireneAPI";
import Loader from "../../../components/atoms/icons/Loader";
import { Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import ClassicIconButton from "../../../components/atoms/buttons/IconButton";
import { updateCompanyData } from "../../../api/companyServices";

const formatAddress = (data) => {
	return (
		`${data.numeroVoieEtablissement || ""} ${data.typeVoieEtablissement || ""} ${
			data.libelleVoieEtablissement || ""
		}, ${data.codePostalEtablissement} ${data.libelleCommuneEtablissement}` || ""
	).toLocaleLowerCase();
};

function ValidateCompany({ company }) {
	const [isOpen, setIsOpen] = useToggle(false);
	const [isLoading, setIsLoading] = useState(false);
	const [results, setResults] = useState(null);
	const queryClient = useQueryClient();

	// fetching sirene API
	useEffect(() => {
		let ignore = false;
		const fetchSireneAPI = async () => {
			try {
				if (isOpen && company.name) {
					setIsLoading(true);
					const { data } = await SireneAPI.get(
						`/entreprises/sirene/V3/siret?q=denominationUniteLegale:"${company.name?.toUpperCase()}"${
							company.siret ? ` AND siret:${company.siret}` : ""
						}`
					);
					if (!ignore) {
						setResults(data.etablissements);
					}
				}
			} catch (error) {
				console.log(error.response.data.header);
			} finally {
				setIsLoading(false);
			}
		};

		fetchSireneAPI();

		return () => {
			ignore = true;
		};
	}, [company, isOpen]);

	// validation confirmed
	const { mutate: updateCompanyMutation } = useMutation({
		mutationFn: (data) => updateCompanyData(company.identifier, data),
		onSuccess: () => {
			setIsOpen();
			queryClient.invalidateQueries(["companies"]);
			return toast.success("Entreprise mise à jour avec succès");
		},
	});
	const handleSelect = (enterprise) => {
		updateCompanyMutation({
			siret: enterprise.siret,
			address: formatAddress(enterprise.adresseEtablissement),
			has_been_validated: true,
			is_valid_company: true,
		});
	};

	// temporary validation
	const { mutate: temporaryValidationMutation } = useMutation({
		mutationFn: (data) => updateCompanyData(company.identifier, data),
		onSuccess: () => {
			setIsOpen();
			queryClient.invalidateQueries(["companies"]);
			return toast.success("Entreprise mise à jour avec succès");
		},
	});
	const handleTemporaryValidation = () => {
		temporaryValidationMutation({
			has_been_validated: true,
			is_valid_company: false,
		});
	};

	const isFullyValidated = company?.is_valid_company && company?.has_been_validated;
	const isPartiallyValidated = !company?.is_valid_company && company?.has_been_validated;
	const isNotValidated = !company?.is_valid_company && !company?.has_been_validated;

	return (
		<>
			{isFullyValidated && <DoneAllIcon fontSize="small" color="success" />}
			{isPartiallyValidated && (
				<Box onClick={setIsOpen}>
					<DoneAllIcon fontSize="small" color="warning" sx={{ cursor: "pointer" }} titleAccess="vérifier à nouveau" />
				</Box>
			)}
			{isNotValidated && <TextButton onClick={setIsOpen}>Vérifier</TextButton>}
			<CustomModal handleClose={() => setIsOpen() && setResults(null)} open={isOpen}>
				<FormHeader title={`Vérification de ${company?.name}`} handleClose={setIsOpen} />
				{isLoading && <Loader />}
				{!results && !isLoading && (
					<>
						<p>Aucun résultat pour {company?.name}</p>
						{!isPartiallyValidated && (
							<TextButton onClick={handleTemporaryValidation}>Marquer comme temporairement vérifiée</TextButton>
						)}
					</>
				)}
				{results && (
					<>
						<p>
							Liste des entreprises correspondantes enregistrées au répertoire Siren, selectionnez la bonne entreprise
						</p>
						<TableContainer sx={{ maxHeight: 440 }}>
							<Table size="small" stickyHeader>
								<TableHead>
									<TableRow>
										<TableCell>Nom</TableCell>
										<TableCell>Adresse</TableCell>
										<TableCell>Siret</TableCell>
										<TableCell>Siege</TableCell>
										<TableCell>Action</TableCell>
									</TableRow>
								</TableHead>
								<TableBody>
									{results.map((result) => (
										<TableRow key={`${result.nic}-${result.siret}`}>
											<TableCell>{result.uniteLegale.denominationUniteLegale.toLowerCase()}</TableCell>
											<TableCell>{formatAddress(result.adresseEtablissement)}</TableCell>
											<TableCell>{result.siret}</TableCell>
											<TableCell sx={{ backgroundColor: `${result.etablissementSiege ? "green" : "orange"}` }}>
												{result.etablissementSiege ? "Oui" : "Non"}
											</TableCell>
											<TableCell>
												<ClassicIconButton
													onClick={() => handleSelect(result)}
													icon={<CheckCircleIcon fontSize="small" />}
												/>
											</TableCell>
										</TableRow>
									))}
								</TableBody>
							</Table>
						</TableContainer>
					</>
				)}
			</CustomModal>
		</>
	);
}

export default ValidateCompany;
