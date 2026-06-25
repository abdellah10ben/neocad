import { Router } from "express";
import asyncErrorHandler from "express-async-handler";
import { AuthService, PassportStrategy } from "../../../services/auth";
import { CheckIdParam } from "../../middleware/checkIdParam";

import { IComponentRoutes } from "../helper";
import { ProjectController } from "./project.controller";

export class ProjectRoutes implements IComponentRoutes<ProjectController> {
	readonly controller: ProjectController = new ProjectController();
	readonly router: Router = Router();
	readonly checkIdParam: CheckIdParam = new CheckIdParam();
	authService: AuthService;

	constructor(defaultStrategy?: PassportStrategy) {
		this.authService = new AuthService();
		this.initRoutes();
	}

	initRoutes(): void {
		this.router.param("projectId", this.checkIdParam.checkId);

		// ===== Base endpoints ===== //
		// add new project
		this.router.post("/", [], asyncErrorHandler(this.controller.httpAddNewProject));
		// get all projects
		this.router.get("/", [], asyncErrorHandler(this.controller.httpGetProjectsList));

		// ===== Project Roles ===== //
		// get all project_roles
		this.router.get("/roles", [], asyncErrorHandler(this.controller.httpGetProjectRoles));

		// ===== Project types ===== //
		// add new project type
		this.router.post("/types", [], asyncErrorHandler(this.controller.httpAddNewProjectType));
		//get all project types
		this.router.get("/types", [], asyncErrorHandler(this.controller.httpGetProjectTypesList));

		// ===== Single Project ===== //
		// get one project
		this.router.get("/:projectId", [], asyncErrorHandler(this.controller.httpGetOneProject));
		// update project data
		this.router.patch("/:projectId", [], asyncErrorHandler(this.controller.httpUpdateProjectData));

		// ===== Participants ===== //
		// add participant users to project
		this.router.post("/:projectId/users", [], asyncErrorHandler(this.controller.httpAddUserToProject));
		// add participant companies to project
		this.router.post("/:projectId/companies", [], asyncErrorHandler(this.controller.httpAddCompanyToProject));
		// get all participants of a project (filter by users or companies with the '?type' query params)
		this.router.get("/:projectId/participants", [], asyncErrorHandler(this.controller.httpGetProjectParticipants));

		// ===== Zones ===== //
		// add new zone to the project
		this.router.post("/:projectId/zones", [], asyncErrorHandler(this.controller.httpAddNewProjectZone));
		// get all zones
		this.router.get("/:projectId/zones", asyncErrorHandler(this.controller.httpGetAllProjectZone));

		// ===== LEVELS ===== //
		// add new level to the project
		this.router.post("/:projectId/levels", [], asyncErrorHandler(this.controller.httpAddNewProjectLevel));
		// get all levels
		this.router.get("/:projectId/levels", [], asyncErrorHandler(this.controller.httpGetAllProjectLevel));

		// ===== LOTS ===== //
		// add new lot to the project
		this.router.post("/:projectId/lots", [], asyncErrorHandler(this.controller.httpAddNewProjectLot));
		// get all lots
		this.router.get("/:projectId/lots", [], asyncErrorHandler(this.controller.httpGetAllProjectLot));

		// ===== STOCKAGE ZONES ===== //
		// add new stockage zone to the project
		this.router.post(
			"/:projectId/stockage-zones",
			[],
			asyncErrorHandler(this.controller.httpAddNewProjectStockageZone)
		);
		// get all stockage zones
		this.router.get("/:projectId/stockage-zones", [], asyncErrorHandler(this.controller.httpGetAllProjectStockageZone));
	}
}
