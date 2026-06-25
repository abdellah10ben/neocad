import { AbsRepository } from "../helper";
import Module, { IModule } from "./module.model";

export class ModuleRepository extends AbsRepository<IModule> {
	constructor() {
		super(Module);
	}
}
