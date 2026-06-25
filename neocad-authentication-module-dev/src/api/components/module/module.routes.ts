import { Router } from "express";
import asyncErrorHandler from "express-async-handler";
import { AuthService, PassportStrategy } from "../../../services/auth";

import { IComponentRoutes } from "../helper";
import { ModuleController } from "./module.controller";

export class ModuleRoutes implements IComponentRoutes<ModuleController> {
	readonly controller: ModuleController = new ModuleController();
	readonly router: Router = Router();
	authService: AuthService;

	constructor(defaultStrategy?: PassportStrategy) {
		this.authService = new AuthService();
		this.initRoutes();
	}

	initRoutes(): void {
		// ===== BASE ENDPOINTS ===== //
		// add new module
		this.router.post("/", asyncErrorHandler(this.controller.httpAddNewModule));
		// get all modules
		this.router.get("/", asyncErrorHandler(this.controller.httpGetModulesList));
	}
}
