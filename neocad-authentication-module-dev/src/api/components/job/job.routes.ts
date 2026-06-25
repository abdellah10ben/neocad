import { Router } from "express";
import asyncErrorHandler from "express-async-handler";
import { AuthService, PassportStrategy } from "../../../services/auth";
import { CheckIdParam } from "../../middleware/checkIdParam";

import { IComponentRoutes } from "../helper";
import { JobController } from "./job.controller";

export class JobRoutes implements IComponentRoutes<JobController> {
	readonly controller: JobController = new JobController();
	readonly router: Router = Router();
	readonly checkIdParam: CheckIdParam = new CheckIdParam();
	authService: AuthService;

	constructor(defaultStrategy?: PassportStrategy) {
		this.authService = new AuthService();
		this.initRoutes();
	}

	initRoutes(): void {
		// request params check
		this.router.param("jobId", this.checkIdParam.checkId);

		// ===== BASE ENDPOINTS ===== //
		// add new job
		this.router.post("/", asyncErrorHandler(this.controller.httpAddNewJob));
		// get all jobs
		this.router.get("/", asyncErrorHandler(this.controller.httpGetAllJobs));

		// ===== SINGLE JOB ENDPOINTS ===== //
		// get one job
		this.router.get("/:jobId", asyncErrorHandler(this.controller.httpGetOneJob));
		// update job
		this.router.patch("/:jobId", asyncErrorHandler(this.controller.httpUpdateJob));
	}
}
