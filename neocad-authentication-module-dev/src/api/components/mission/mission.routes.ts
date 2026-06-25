import { Router } from "express";
import asyncErrorHandler from "express-async-handler";
import { check } from "express-validator";
import { AuthService, PassportStrategy } from "../../../services/auth";
import { CheckIdParam } from "../../middleware/checkIdParam";

import { IComponentRoutes } from "../helper";
import { MissionController } from "./mission.controller";

export class MissionRoutes implements IComponentRoutes<MissionController> {
	readonly controller: MissionController = new MissionController();
	readonly router: Router = Router();
	readonly checkIdParam: CheckIdParam = new CheckIdParam();
	authService: AuthService;

	constructor(defaultStrategy?: PassportStrategy) {
		this.authService = new AuthService();
		this.initRoutes();
	}

	initRoutes(): void {
		this.router.param("missionId", this.checkIdParam.checkId);

		// ===== Base endpoints ===== //
		// Add new mission
		this.router.post("/", [], asyncErrorHandler(this.controller.httpAddNewMission));
		// get all project's missions
		this.router.get("/", [], asyncErrorHandler(this.controller.httpGetMissionsList));

		// ===== Mission Categories ===== //
		// create mission category
		this.router.post("/categories", [], asyncErrorHandler(this.controller.httpAddNewMissionCategory));
		// get all mission categories
		this.router.get("/categories", [], asyncErrorHandler(this.controller.httpGetMissionCategoriesList));

		// ===== Single mission ===== //
		// get one mission
		this.router.get("/:missionId", [], asyncErrorHandler(this.controller.httpGetOneMission));
		// update mission data
		this.router.patch(
			"/:missionId",
			[
				check(["companies", "users", "created_by"])
					.not()
					.exists()
					.withMessage((_, { path }) => `route not valid for updating ${path}`),
				this.authService.validateRequest,
			],
			asyncErrorHandler(this.controller.httpUpdateMission)
		);

		// ===== Mission's users and companies ===== //
		// add users to mission
		this.router.post("/:missionId/users", [], asyncErrorHandler(this.controller.httpAddUserToMission));
		// add companies to mission
		this.router.post("/:missionId/companies", [], asyncErrorHandler(this.controller.httpAddCompanyToMission));
		// get all participants of a mission (filter by users or companies with the '?type' query params)
		this.router.get("/:missionId/participants", [], asyncErrorHandler(this.controller.httpGetMissionParticipants));
	}
}
