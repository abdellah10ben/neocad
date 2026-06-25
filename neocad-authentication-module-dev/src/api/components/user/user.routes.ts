import { Router } from "express";
import asyncErrorHandler from "express-async-handler";
import { body, check } from "express-validator";
import { AuthService, PassportStrategy } from "../../../services/auth";
import { CheckIdParam } from "../../middleware/checkIdParam";
import { parseCSVMiddleware, uploadCSV } from "../../middleware/uploadCSV";

import { IComponentRoutes } from "../helper";
import { UserController } from "./user.controller";

export class UserRoutes implements IComponentRoutes<UserController> {
	readonly controller: UserController = new UserController();
	readonly router: Router = Router();
	readonly checkIdParam: CheckIdParam = new CheckIdParam();
	authService: AuthService;

	constructor(defaultStrategy?: PassportStrategy) {
		this.authService = new AuthService();
		this.initRoutes();
	}

	initRoutes(): void {
		// request params check
		this.router.param("userId", this.checkIdParam.checkId);

		// ===== BASE ENDPOINTS ===== //
		// Add a new user
		this.router.post("/", [], asyncErrorHandler(this.controller.httpAddNewUser));
		// get all user list
		this.router.get("/", [], asyncErrorHandler(this.controller.httpGetUsersList));

		// route for uploading multiple users via a csv file
		this.router.post("/upload", [uploadCSV, parseCSVMiddleware], asyncErrorHandler(this.controller.httpUploadUsers));

		// ===== ROLES ENDPOINTS ===== //
		// get all roles
		this.router.get("/roles", [], asyncErrorHandler(this.controller.httpGetRolesList));

		// ===== SINGLE USER ENDPOINTS ===== //
		// get specific user data
		this.router.get("/:userId", [], asyncErrorHandler(this.controller.httpGetOneUser));
		// update user data
		this.router.patch(
			"/:userId",
			[
				check(["password", "role", "project_role", "access", "company", "status", "is_verified", "collaborates_in"])
					.not()
					.exists()
					.withMessage((_, { path }) => `route not valid for updating ${path}`),
				this.authService.validateRequest,
			],
			asyncErrorHandler(this.controller.httpUpdateUserData)
		);
		// update user email
		this.router.patch(
			"/:userId/update-email",
			[body("email").isEmail()],
			asyncErrorHandler(this.controller.httpUpdateUserEmail)
		);
		// update user password
		this.router.patch(
			"/:userId/update-password",
			[body("password").isString()],
			asyncErrorHandler(this.controller.httpUpdateUserPassword)
		);
		// update user role
		this.router.patch(
			"/:userId/update-role",
			[body("role").isString()],
			asyncErrorHandler(this.controller.httpUpdateUserRole)
		);
		// update user project role
		this.router.patch(
			"/:userId/update-project-role",
			[body("project_role").isString()],
			asyncErrorHandler(this.controller.httpUpdateUserProjectRole)
		);
		// update user access
		this.router.patch(
			"/:userId/update-access",
			[body("access").isString()],
			asyncErrorHandler(this.controller.httpUpdateUserAccess)
		);
		// update user status
		this.router.patch(
			"/:userId/update-status",
			[body("status").isString()],
			asyncErrorHandler(this.controller.httpUpdateUserStatus)
		);
		// update user company
		this.router.patch(
			"/:userId/update-company",
			[body("company").isString()],
			asyncErrorHandler(this.controller.httpUpdateUserCompany)
		);
		// update user collaborates in
		this.router.patch(
			"/:userId/update-collaborates-companies",
			[body("collaborates_in").isString()],
			asyncErrorHandler(this.controller.httpUpdateUserCollaboratesCompanies)
		);

		// ===== SINGLE USER PROJECTS - MISSIONS - TASKS ENDPOINTS ===== //
		// get user's projects
		this.router.get("/:userId/projects", [], asyncErrorHandler(this.controller.httpGetUserProjects));
		// get user's missions
		this.router.get("/:userId/missions", [], asyncErrorHandler(this.controller.httpGetUserMissions));
		// get user's tasks
		this.router.get("/:userId/tasks", [], asyncErrorHandler(this.controller.httpGetUserTasks));
	}
}
