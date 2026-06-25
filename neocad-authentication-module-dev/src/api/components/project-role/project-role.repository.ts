import { AbsRepository } from "../helper";
import ProjectRole, { IProjectRole } from "./project-role.model";

export class ProjectRoleRepository extends AbsRepository<IProjectRole> {
	constructor() {
		super(ProjectRole);
	}
}
