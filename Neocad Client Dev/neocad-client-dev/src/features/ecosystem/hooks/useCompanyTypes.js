import { useQuery } from "@tanstack/react-query";
import { getAllCompanyTypes } from "../../../api/companyServices";
import { useCurrentUserState } from "../../../store/currentUserStore";

export const useCompanyTypes = () => {
	const { currentUser } = useCurrentUserState();
	const { data, isLoading } = useQuery({
		queryKey: ["companyTypes"],
		enabled: currentUser.role?.position <= 2,
		queryFn: () => getAllCompanyTypes(),
	});

	return { companyTypes: data?.results, isLoading };
};
