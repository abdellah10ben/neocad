import { AbsRepository } from "../../helper";
import MissionCategory, { IMissionCategory } from "./mission-category.model";

export class MissionCategoryRepository extends AbsRepository<IMissionCategory> {
	constructor() {
		super(MissionCategory);
	}
}
