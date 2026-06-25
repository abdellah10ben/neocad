import { AbsRepository } from "../helper";
import Status, { IStatus } from "./status.model";

export class StatusRepository extends AbsRepository<IStatus> {
	constructor() {
		super(Status);
	}
}
