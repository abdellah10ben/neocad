import { Router } from "express";
import asyncErrorHandler from "express-async-handler";
import { AuthService, PassportStrategy } from "../../../services/auth";
import { CheckIdParam } from "../../middleware/checkIdParam";

import { IComponentRoutes } from "../helper";
import { PhaseController } from "./phase.controller";

export class PhaseRoutes implements IComponentRoutes<PhaseController> {
	readonly controller: PhaseController = new PhaseController();
	readonly router: Router = Router();
	readonly checkIdParam: CheckIdParam = new CheckIdParam();
	authService: AuthService;

	constructor(defaultStrategy?: PassportStrategy) {
		this.authService = new AuthService();
		this.initRoutes();
	}

	initRoutes(): void {
		// request params check
		this.router.param("phaseId", this.checkIdParam.checkId);

		// ===== BASE ENDPOINTS ===== //
		// Add new phase
		this.router.post("/", [], asyncErrorHandler(this.controller.httpAddNewPhase));
		// Get all phases
		this.router.get("/", [], asyncErrorHandler(this.controller.httpGetAllPhases));

		// ===== SINGLE PHASE ENDPOINTS ===== //
		// Get specific phase
		this.router.get("/:phaseId", [], asyncErrorHandler(this.controller.httpGetOnePhase));
		// Update specific phase
		this.router.patch("/:phaseId", [], asyncErrorHandler(this.controller.httpUpdatePhase));
	}
}
