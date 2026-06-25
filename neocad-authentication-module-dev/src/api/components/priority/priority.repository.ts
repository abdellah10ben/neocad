import { AbsRepository } from "../helper";
import Priority, { IPriority } from "./priority.model";

export class PriorityRepository extends AbsRepository<IPriority> {
	constructor() {
		super(Priority);
	}
}
