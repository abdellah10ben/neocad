import { Router } from "express";
import asyncErrorHandler from "express-async-handler";
import { AuthService, PassportStrategy } from "../../../services/auth";

import { IComponentRoutes } from "../helper";
import { StatusController } from "./status.controller";

export class StatusRoutes implements IComponentRoutes<StatusController> {
	readonly controller: StatusController = new StatusController();
	readonly router: Router = Router();
	authService: AuthService;

	constructor(defaultStrategy?: PassportStrategy) {
		this.authService = new AuthService();
		this.initRoutes();
	}

	initRoutes(): void {
		// ===== BASE ENDPOINTS ===== //
		// add a new status
		this.router.post("/", [], asyncErrorHandler(this.controller.httpAddNewStatus));
		// get all statuses (all or filtered by query param '?type')
		this.router.get("/", [], asyncErrorHandler(this.controller.httpGetAllStatus));
	}
}
