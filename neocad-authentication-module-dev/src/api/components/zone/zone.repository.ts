import { AbsRepository } from "../helper";
import Zone, { IZone } from "./zone.model";

export class ZoneRepository extends AbsRepository<IZone> {
	constructor() {
		super(Zone);
	}
}
