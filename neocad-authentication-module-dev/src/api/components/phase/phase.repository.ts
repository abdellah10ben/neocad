import { AbsRepository } from "../helper";
import Phase, { IPhase } from "./phase.model";

export class PhaseRepository extends AbsRepository<IPhase> {
	constructor() {
		super(Phase);
	}
}
