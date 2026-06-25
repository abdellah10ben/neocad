import { AbsRepository } from "../helper";
import Role, { IRole } from "./role.model";

export class RoleRepository extends AbsRepository<IRole> {
	constructor() {
		super(Role);
	}
}
