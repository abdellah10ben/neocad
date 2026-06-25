import { AbsRepository } from "../../helper";
import ProjectType, { IProjectType } from "./project-type.model";

export class ProjectTypeRepository extends AbsRepository<IProjectType> {
	constructor() {
		super(ProjectType);
	}
}
