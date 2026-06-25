import { AbsRepository } from "../helper";
import Task, { ITask } from "./task.model";

export class TaskRepository extends AbsRepository<ITask> {
	constructor() {
		super(Task);
	}
}
