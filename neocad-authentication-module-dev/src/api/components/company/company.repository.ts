import { AbsRepository } from "../helper";
import Company, { ICompany } from "./company.model";

export class CompanyRepository extends AbsRepository<ICompany> {
	constructor() {
		super(Company);
	}
}
