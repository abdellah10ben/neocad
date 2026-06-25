import { AbsRepository } from "../helper";
import Plan, { IPlan } from "./plan.model";

export class PlanRepository extends AbsRepository<IPlan> {
	constructor() {
		super(Plan);
	}
}
