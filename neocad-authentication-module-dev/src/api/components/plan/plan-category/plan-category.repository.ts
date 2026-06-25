import { AbsRepository } from "../../helper";
import PlanCategory, { IPlanCategory } from "./plan-category.model";

export class PlanCategoryRepository extends AbsRepository<IPlanCategory> {
	constructor() {
		super(PlanCategory);
	}
}
