import { AbsRepository } from "../helper";
import Mission, { IMission } from "./mission.model";

export class MissionRepository extends AbsRepository<IMission> {
	constructor() {
		super(Mission);
	}
}
