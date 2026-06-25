import { AbsRepository } from "../helper";
import Team, { ITeam } from "./team.model";

export class TeamRepository extends AbsRepository<ITeam> {
	constructor() {
		super(Team);
	}
}
