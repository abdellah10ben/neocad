import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useCurrentUserState } from "../../../store/currentUserStore";
import { updateCompanyData } from "../../../api/companyServices";
import { toast } from "react-toastify";

import ModuleTitle from "../../../components/atoms/typographies/titles/ModuleTitle";
import DisplayToForm from "../../../components/molecules/forms/displayToForm/DisplayToForm";
import ProfileWrapper from "../../../layouts/wrappers/ProfileWrapper";
import TextButton from "../../../components/atoms/buttons/TextButton";

const MyCompany = () => {
	// methods from react hook form to retrieve the values and submit them
	const { register, handleSubmit } = useForm();
	const { currentUser } = useCurrentUserState();
	const queryClient = useQueryClient();
	const { mutate: updateUserCompanyDataMutation } = useMutation({
		mutationFn: (data) => updateCompanyData(currentUser?.company._id, data),
		onSuccess: () => {
			queryClient.invalidateQueries(["user", currentUser?._id]);
			return toast.success("Informations modifiées.");
		},
	});

	const companyData = currentUser?.company;
	//define which infos we need to render and make possible to update for the mere company
	function getCompanyUpdatableInfos(companyData) {
		if (companyData) {
			return {
				name: companyData.name ? companyData.name : "",
				siret: companyData.siret ? companyData.siret : "",
			};
		}
	}

	const updatableData = getCompanyUpdatableInfos(companyData);
	//onSubmit function for the form
	const onSubmitUpdate = async (e) => {
		updateUserCompanyDataMutation(e);
	};

	return (
		<ProfileWrapper
			title={<ModuleTitle child={"Mon Entreprise"} />}
			body={
				<>
					<DisplayToForm data={updatableData} register={register} disabled={currentUser?.role.name !== "super-admin"} />
					<TextButton onClick={handleSubmit(onSubmitUpdate)} type={"submit"}>
						Modifier
					</TextButton>
				</>
			}
		/>
	);
};

export default MyCompany;
