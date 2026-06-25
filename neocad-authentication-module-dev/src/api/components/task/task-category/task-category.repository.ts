import { AbsRepository } from "../../helper";
import TaskCategory, { ITaskCategory } from "./task-category.model";

export class TaskCategoryRepository extends AbsRepository<ITaskCategory> {
	constructor() {
		super(TaskCategory);
	}
}
