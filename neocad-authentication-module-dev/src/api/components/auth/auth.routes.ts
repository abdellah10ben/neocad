import { Router } from "express";
import asyncErrorHandler from "express-async-handler";
import { AuthService } from "../../../services/auth";
import { CheckIdParam } from "../../middleware/checkIdParam";

import { IComponentRoutes } from "../helper";
import { AuthController } from "./auth.controller";

export class AuthRoutes implements IComponentRoutes<AuthController> {
	readonly controller: AuthController = new AuthController();
	readonly router: Router = Router();
	readonly checkIdParam: CheckIdParam = new CheckIdParam();
	authService: AuthService;

	constructor() {
		this.authService = new AuthService();
		this.initRoutes();
	}

	initRoutes(): void {
		this.router.param("userId", this.checkIdParam.checkId);

		// register new user
		this.router.post("/register", asyncErrorHandler(this.controller.httpRegister));

		// authenticate user
		this.router.post("/login", asyncErrorHandler(this.controller.httpLogin));

		// refresh token
		this.router.post("/refresh", asyncErrorHandler(this.controller.httpRefreshToken));

		// authenticate admin user
		this.router.post("/admin/login", asyncErrorHandler(this.controller.httpSignInAdmin));

		// logout (by removing refresh token from bdd)
		this.router.post("/logout", asyncErrorHandler(this.controller.httpLogout));

		// get user's last authenticate date
		// TODO add cors protection here later
		this.router.get("/last-authenticate/:userId", [], asyncErrorHandler(this.controller.httpGetLastAuthentication));

		// update password first connection
		// TODO add cors protection here later
		this.router.patch("/first-password/:userId", [], asyncErrorHandler(this.controller.httpSetFirstPassword));
	}
}
