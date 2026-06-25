import { AbsRepository } from "../helper";
import Level, { ILevel } from "./level.model";

export class LevelRepository extends AbsRepository<ILevel> {
	constructor() {
		super(Level);
	}
}
