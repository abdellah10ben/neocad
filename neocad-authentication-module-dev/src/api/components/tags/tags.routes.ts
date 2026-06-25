import { Router } from "express";
import asyncErrorHandler from "express-async-handler";
import { AuthService, PassportStrategy } from "../../../services/auth";

import { IComponentRoutes } from "../helper";
import { TagsController } from "./tags.controller";

export class TagsRoutes implements IComponentRoutes<TagsController> {
	readonly controller: TagsController = new TagsController();
	readonly router: Router = Router();
	authService: AuthService;

	constructor(defaultStrategy?: PassportStrategy) {
		this.authService = new AuthService();
		this.initRoutes();
	}

	initRoutes(): void {
		// ===== BASE ENDPOINTS ===== //
		// add new tag
		this.router.post("/", asyncErrorHandler(this.controller.httpAddNewTag));
		// get all tags
		this.router.get("/", asyncErrorHandler(this.controller.httpGetAllTags));

		// ===== SINGLE TAG ENDPOINTS ===== //
		// get specific tag
		this.router.get("/:tagId", asyncErrorHandler(this.controller.httpGetOneTag));
		// update tag
		this.router.patch("/:tagId", asyncErrorHandler(this.controller.httpUpdateTagData));
	}
}
