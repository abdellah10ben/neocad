import { AbsRepository } from "../helper";
import Job, { IJob } from "./job.model";

export class JobRepository extends AbsRepository<IJob> {
	constructor() {
		super(Job);
	}
}
