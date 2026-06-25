import { Router } from "express";
import asyncErrorHandler from "express-async-handler";
import { AuthService, PassportStrategy } from "../../../services/auth";

import { CheckIdParam } from "../../middleware/checkIdParam";
import { uploadPlanMiddleware } from "./plan.middleware";
import authMiddleware from "../../middleware/auth";

import { IComponentRoutes } from "../helper";
import { PlanController } from "./plan.controller";

export class PlanRoutes implements IComponentRoutes<PlanController> {
	readonly controller: PlanController = new PlanController();
	readonly router: Router = Router();
	readonly checkIdParam: CheckIdParam = new CheckIdParam();
	authService: AuthService;

	constructor() {
		this.authService = new AuthService();
		this.initRoutes();
	}

	initRoutes(): void {
		// request params check
		this.router.param("planId", this.checkIdParam.checkId);
		this.router.param("sheetId", this.checkIdParam.checkId);

		// ===== Base endpoints ===== //
		// add a plan
		this.router.post("/", [authMiddleware, uploadPlanMiddleware], asyncErrorHandler(this.controller.httpAddNewPlan));
		// get all plans
		this.router.get("/", [authMiddleware], asyncErrorHandler(this.controller.httpGetAllPlans));

		// ===== Single plan endpoints ===== //
		// get one plan data
		this.router.get("/:planId", [authMiddleware], asyncErrorHandler(this.controller.httpGetOnePlan));
		// update plan data
		this.router.patch("/:planId", [authMiddleware], asyncErrorHandler(this.controller.httpUpdatePlan));

		// ===== Plan's sheet(s) endpoints ===== //
		// Add a sheet to plan
		this.router.post(
			"/:planId/sheets",
			[authMiddleware, uploadPlanMiddleware],
			asyncErrorHandler(this.controller.httpAddNewSheetToPlan)
		);
		// get a plan's sheets
		this.router.get("/:planId/sheets", [authMiddleware], asyncErrorHandler(this.controller.httpGetPlanSheets));
		// get a sheet data
		this.router.get("/:planId/sheets/:sheetId", [authMiddleware], asyncErrorHandler(this.controller.httpGetSheetData));
		// update sheet data
		this.router.patch(
			"/:planId/sheets/:sheetId",
			[authMiddleware],
			asyncErrorHandler(this.controller.httpUpdateSheetData)
		);
		// download a sheet file
		this.router.get("/:planId/sheet/:fileName", [], asyncErrorHandler(this.controller.httpDownloadSheetFile));
	}
}
