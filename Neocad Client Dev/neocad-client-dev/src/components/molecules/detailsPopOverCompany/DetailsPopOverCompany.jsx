import DetailsPopOverCompanyView from "./DetailsPopOverCompany.View";
import { getCompanyUsers } from "../../../api/companyServices";
import { useQuery } from "@tanstack/react-query";

const DetailsPopOverCompany = ({ company }) => {
	const { data: companyUsers } = useQuery({
		queryKey: ["companies", company._id],
		enabled: !!company._id,
		queryFn: () => getCompanyUsers(company._id),
	});

	return <DetailsPopOverCompanyView companyDetails={company} companyUsers={companyUsers?.results} />;
};

export default DetailsPopOverCompany;
