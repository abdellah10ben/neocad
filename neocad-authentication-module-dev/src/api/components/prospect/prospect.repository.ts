import { AbsRepository } from "../helper";
import Prospect, { IProspect } from "./prospect.model";

export class ProspectRepository extends AbsRepository<IProspect> {
	constructor() {
		super(Prospect);
	}
}
