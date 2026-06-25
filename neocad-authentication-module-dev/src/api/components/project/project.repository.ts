import { AbsRepository } from "../helper";
import Project, { IProject } from "./project.model";

export class ProjectRepository extends AbsRepository<IProject> {
	constructor() {
		super(Project);
	}
}
