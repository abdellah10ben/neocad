import { Router } from "express";
import asyncErrorHandler from "express-async-handler";
import { AuthService, PassportStrategy } from "../../../services/auth";
import { CheckIdParam } from "../../middleware/checkIdParam";

import { IComponentRoutes } from "../helper";
import { TeamController } from "./team.controller";

export class TeamRoutes implements IComponentRoutes<TeamController> {
	readonly controller: TeamController = new TeamController();
	readonly router: Router = Router();
	readonly checkIdParam: CheckIdParam = new CheckIdParam();
	authService: AuthService;

	constructor(defaultStrategy?: PassportStrategy) {
		this.authService = new AuthService();
		this.initRoutes();
	}

	initRoutes(): void {
		// request param check
		this.router.param("teamId", this.checkIdParam.checkId);

		// ===== BASE ENDPOINTS ===== //
		// add new team
		this.router.post("/", asyncErrorHandler(this.controller.httpAddNewTeam));
		// get all teams
		this.router.get("/", asyncErrorHandler(this.controller.httpGetAllTeams));

		// ===== SINGLE TEAM ENDPOINTS ===== //
		// get specific team data
		this.router.get("/:teamId", asyncErrorHandler(this.controller.httpGetOneTeam));
		// update team data
		this.router.patch("/:teamId", asyncErrorHandler(this.controller.httpUpdateTeamData));
	}
}
