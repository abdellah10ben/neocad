import CompanyFormView from "./CompanyForm.View";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useCurrentUserState } from "../../../store/currentUserStore";
import { createCompany } from "../../../api/companyServices";
import { useCompanyTypes } from "../hooks/useCompanyTypes";
import SireneAPI from "../../../services/sireneAPI";

const CompanyForm = ({ handleClose }) => {
	const { currentUser } = useCurrentUserState();

	// hook for the company's types
	const { companyTypes } = useCompanyTypes();

	const queryClient = useQueryClient();
	const { mutate: addNewCompanyMutation } = useMutation({
		mutationFn: (data) => createCompany(data),
		onSuccess: () => {
			queryClient.invalidateQueries(["companies"]);
			handleClose();
			return toast.success("Nouvelle entreprise ajoutée.");
		},
	});
	//default values for new company
	function getDefaultValues(modules) {
		const entries = new Map([modules.map((el) => [el.name, false])]);
		const obj = Object.fromEntries(entries);
		return {
			name: "",
			siret: "",
			company_type: companyTypes?.results?.[0]?._id,
			access: [],
			parent_company: currentUser?.company._id,
			...obj,
		};
	}
	const defaultNewCompanyValues = getDefaultValues(currentUser?.access);

	//call methods from react hook form, assign default values in the form from the hook
	const { handleSubmit, register, reset, control, watch } = useForm({
		defaultValues: defaultNewCompanyValues,
	});
	//reformat the data obtained in the form, modules become an array of string
	function formatPostRequest(e) {
		let formatted = {
			name: e.name,
			siret: e.siret,
			company_type: e.company_type,
			parent_company: e.parent_company,
			access: [],
		};
		currentUser.access.forEach((element) => (e[element.name] ? formatted.access.push(element._id) : null));
		return formatted;
	}
	//format data and do a post request to the api
	const onSubmit = async (e) => {
		if (e.name && e.siret && e.company_type) {
			const formattedData = formatPostRequest(e);
			//addNewCompanyMutation(formattedData);
		}
		if (e.name) {
			const res = watch(["name", "siret"]);
			console.log(res);
			const { data } = await SireneAPI.get(
				`/entreprises/sirene/V3/siret?q=denominationUniteLegale:"${e.name?.toUpperCase()}"`
			);
			console.log(data);
		}
	};

	return (
		<CompanyFormView
			control={control}
			companyTypes={companyTypes}
			handleSubmit={handleSubmit}
			register={register}
			onSubmit={onSubmit}
			reset={reset}
			defaultNewCompanyValues={defaultNewCompanyValues}
		/>
	);
};

export default CompanyForm;
