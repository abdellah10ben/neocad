import { Router } from "express";
import asyncErrorHandler from "express-async-handler";
import { AuthService, PassportStrategy } from "../../../services/auth";
import { CheckIdParam } from "../../middleware/checkIdParam";

import { IComponentRoutes } from "../helper";
import { AdminController } from "./admin.controller";

import adminAuthMiddleware from "../../middleware/adminAuth";
import { body, check } from "express-validator";

export class AdminRoutes implements IComponentRoutes<AdminController> {
	readonly controller: AdminController = new AdminController();
	readonly router: Router = Router();
	readonly checkIdParam: CheckIdParam = new CheckIdParam();
	authService: AuthService;

	constructor(defaultStrategy?: PassportStrategy) {
		this.authService = new AuthService();
		this.initRoutes();
	}

	initRoutes(): void {
		// handle routes's id validation
		this.router.param("adminUserId", this.checkIdParam.checkId);
		this.router.param("companyId", this.checkIdParam.checkId);

		// ===== Admin Users endpoints ===== //
		// Add a new admin user
		this.router.post("/users", [], asyncErrorHandler(this.controller.httpAddNewAdminUser));
		// Get all admin users
		this.router.get("/users", [], asyncErrorHandler(this.controller.httpGetAdminUsersList));

		// ===== Single admin user endpoints ===== //
		// Get an admin user by id
		this.router.get("/users/:adminUserId", [], asyncErrorHandler(this.controller.httpGetOneAdminUserDataById));
		// update admin user data
		this.router.patch(
			"/users/:adminUserId",
			[
				check(["email", "password", "role", "status", "is_verified"])
					.not()
					.exists()
					.withMessage((_, { path }) => `route not valid for updating ${path}`),
				this.authService.validateRequest,
			],
			asyncErrorHandler(this.controller.httpUpdateAdminData)
		);
		// update admin user email
		this.router.patch(
			"/users/:adminUserId/update-email",
			[body("email").isEmail()],
			asyncErrorHandler(this.controller.httpUpdateAdminEmail)
		);
		// update admin user password
		this.router.patch(
			"/users/:adminUserId/update-password",
			[body("password").isString()],
			asyncErrorHandler(this.controller.httpUpdateAdminPassword)
		);
		// update admin user role
		this.router.patch(
			"/users/:adminUserId/update-role",
			[body("role").isString(), body("role_title").isString()],
			asyncErrorHandler(this.controller.httpUpdateAdminRole)
		);
		// update admin user status
		this.router.patch(
			"/users/:adminUserId/update-status",
			[body("status").isString()],
			asyncErrorHandler(this.controller.httpUpdateAdminStatus)
		);

		// ===== Admin roles endpoints ===== //
		// Get all roles
		this.router.get("/roles", [], asyncErrorHandler(this.controller.httpGetRolesList));

		// ===== Configure company and user endpoints ===== //
		// new company setup
		this.router.post("/setup/companies", [], asyncErrorHandler(this.controller.httpSetupCompany));
		// new user setup
		this.router.post("/setup/users", [], asyncErrorHandler(this.controller.httpSetupUser));
		// set company administrator
		this.router.patch(
			"/setup/companies/:companyId",
			[],
			asyncErrorHandler(this.controller.httpSetCompanyAdministrator)
		);
	}
}
