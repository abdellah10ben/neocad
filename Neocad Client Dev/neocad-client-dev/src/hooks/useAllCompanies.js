import { useQuery } from "@tanstack/react-query";
import { getAllCompanies } from "../api/companyServices";

export const useAllCompanies = () => {
	const { data, isLoading } = useQuery({
		queryKey: ["companies"],
		queryFn: () => getAllCompanies(),
	});

	return { companies: data?.results, isLoading };
};
