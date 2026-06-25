import { AbsRepository } from "../../helper";
import CompanyType, { ICompanyType } from "./company-type.model";

export class CompanyTypeRepository extends AbsRepository<ICompanyType> {
	constructor() {
		super(CompanyType);
	}
}
