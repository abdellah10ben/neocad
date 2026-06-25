import { AbsRepository } from "../helper";
import NeocadRole, { INeocadRole } from "./neocad-role.model";

export class NeocadRoleRepository extends AbsRepository<INeocadRole> {
	constructor() {
		super(NeocadRole);
	}
}
