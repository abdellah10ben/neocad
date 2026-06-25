import { Router } from "express";
import asyncErrorHandler from "express-async-handler";
import { AuthService, PassportStrategy } from "../../../services/auth";
import { CheckIdParam } from "../../middleware/checkIdParam";

import { IComponentRoutes } from "../helper";
import { TaskController } from "./task.controller";

export class TaskRoutes implements IComponentRoutes<TaskController> {
	readonly controller: TaskController = new TaskController();
	readonly router: Router = Router();
	readonly checkIdParam: CheckIdParam = new CheckIdParam();
	authService: AuthService;

	constructor(defaultStrategy?: PassportStrategy) {
		this.authService = new AuthService();
		this.initRoutes();
	}

	initRoutes(): void {
		// request params check
		this.router.param("taskId", this.checkIdParam.checkId);

		// ===== Base endpoints ===== //
		// Add new task
		this.router.post("/", [], asyncErrorHandler(this.controller.httpAddNewTask));
		// get all project's tasks
		this.router.get("/", [], asyncErrorHandler(this.controller.httpGetTasksList));

		// ===== task Categories ===== //
		// create task category
		this.router.post("/categories", [], asyncErrorHandler(this.controller.httpAddNewTaskCategory));
		// get all task categories
		this.router.get("/categories", [], asyncErrorHandler(this.controller.httpGetTaskCategoriesList));

		// ===== Single task ===== //
		// get one task
		this.router.get("/:taskId", [], asyncErrorHandler(this.controller.httpGetOnetask));
		// update task data
		this.router.patch("/:taskId", [], asyncErrorHandler(this.controller.httpUpdateTaskData));

		// ===== task's users and companies ===== //
		// add users to task
		this.router.post("/:taskId/users", [], asyncErrorHandler(this.controller.httpAddUserToTask));
		// add companies to task
		this.router.post("/:taskId/companies", [], asyncErrorHandler(this.controller.httpAddCompanyToTask));
		// get all participants of a task (filter by users or companies with the '?type' query params)
		this.router.get("/:taskId/participants", [], asyncErrorHandler(this.controller.httpGetTaskParticipants));

		// ===== Related tasks ===== //
		// add related tasks
		this.router.post("/:taskId/related", [], asyncErrorHandler(this.controller.httpAddRelatedTask));
		// get all related tasks
		this.router.get("/:taskId/related", [], asyncErrorHandler(this.controller.httpGetRelatedTasks));

		// ===== Task checks ===== //
		// add a task check
		this.router.post("/:taskId/checks", [], asyncErrorHandler(this.controller.httpAddTaskCheck));
		// get all task checks for a task
		this.router.get("/:taskId/checks", [], asyncErrorHandler(this.controller.httpGetTaskChecks));
		// update a specific task check
		this.router.patch("/:taskId/checks/:checkId", [], asyncErrorHandler(this.controller.httpUpdateTaskCheck));

		// ===== Plans ===== //
		// add plan to a task
		this.router.post("/:taskId/plans", [], asyncErrorHandler(this.controller.httpAddTaskPlan));
		// get task's plans
		this.router.get("/:taskId/plans", [], asyncErrorHandler(this.controller.httpGetTaskPlan));

		// ===== Files ===== //
		// add file to a task
		this.router.post("/:taskId/files", [], asyncErrorHandler(this.controller.httpAddTaskPlan));
		// get task's files
		this.router.get("/:taskId/files", [], asyncErrorHandler(this.controller.httpGetTaskFiles));
	}
}
