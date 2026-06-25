import { Router } from "express";
import asyncErrorHandler from "express-async-handler";
import { AuthService, PassportStrategy } from "../../../services/auth";
import { CheckIdParam } from "../../middleware/checkIdParam";

import { IComponentRoutes } from "../helper";
import { ProspectController } from "./prospect.controller";

export class ProspectRoutes implements IComponentRoutes<ProspectController> {
	readonly controller: ProspectController = new ProspectController();
	readonly router: Router = Router();
	readonly checkIdParam: CheckIdParam = new CheckIdParam();
	authService: AuthService;

	constructor(defaultStrategy?: PassportStrategy) {
		this.authService = new AuthService();
		this.initRoutes();
	}

	initRoutes(): void {
		// handle routes's id validation
		this.router.param("prospectId", this.checkIdParam.checkId);

		// ===== BASE ENDPOINTS ===== //
		this.router
			.route("/")
			// add a new prospect
			.post(asyncErrorHandler(this.controller.httpAddNewProspect))
			// get all prospects
			.get(asyncErrorHandler(this.controller.httpGetProspectsList));

		// ===== SINGLE PROSPECT ENDPOINTS ===== //
		this.router
			.route("/:prospectId")
			// get one prospect
			.get(asyncErrorHandler(this.controller.httpGetOneProspectData))
			.patch(asyncErrorHandler(this.controller.httpUpdateOneProspectData));
	}
}
