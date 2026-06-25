import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useCurrentUserState } from "../../../store/currentUserStore";
import { updateUser } from "../../../api/userServices";
import { toast } from "react-toastify";

import ProfileWrapper from "../../../layouts/wrappers/ProfileWrapper";
import DisplayToForm from "../../../components/molecules/forms/displayToForm/DisplayToForm";
import ModuleTitle from "../../../components/atoms/typographies/titles/ModuleTitle";
import TextButton from "../../../components/atoms/buttons/TextButton";
import Loader from "../../../components/atoms/icons/Loader";

const PersonalInformations = () => {
	const { currentUser } = useCurrentUserState();
	const queryClient = useQueryClient();
	const { mutate: updateUserInfosMutation } = useMutation({
		mutationFn: (data) => updateUser(currentUser._id, data),
		onSuccess: () => {
			queryClient.invalidateQueries(["users", currentUser?._id]);
			return toast.success("Informations modifiées.");
		},
	});

	const data = { firstname: currentUser?.firstname, lastname: currentUser?.lastname, email: currentUser?.email };
	const { register, handleSubmit } = useForm({ defaultValues: data });

	const onSubmit = async (e) => {
		updateUserInfosMutation(e);
	};

	return (
		<ProfileWrapper
			title={<ModuleTitle child={"Vos informations personnelles"} />}
			body={
				<>
					{!data.firstname ? (
						<Loader />
					) : (
						<>
							<DisplayToForm data={data} register={register} disabled={false} />
							<TextButton onClick={handleSubmit(onSubmit)} type={"submit"}>
								Modifier
							</TextButton>
						</>
					)}
				</>
			}
		/>
	);
};

export default PersonalInformations;
