import { Router } from "express";
import asyncErrorHandler from "express-async-handler";
import { AuthService, PassportStrategy } from "../../../services/auth";

import { IComponentRoutes } from "../helper";
import { PriorityController } from "./priority.controller";

export class PriorityRoutes implements IComponentRoutes<PriorityController> {
	readonly controller: PriorityController = new PriorityController();
	readonly router: Router = Router();
	authService: AuthService;

	constructor(defaultStrategy?: PassportStrategy) {
		this.authService = new AuthService();
		this.initRoutes();
	}

	initRoutes(): void {
		// ===== BASE ENDPOINTS ===== //
		// add new priority
		this.router.post("/", asyncErrorHandler(this.controller.httpAddNewPriority));
		// get all priorities
		this.router.get("/", asyncErrorHandler(this.controller.httpGetAllPriorities));
	}
}
