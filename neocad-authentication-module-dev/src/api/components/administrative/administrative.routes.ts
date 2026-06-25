import { Router } from "express";
import asyncErrorHandler from "express-async-handler";
import { check } from "express-validator";
import { AuthService, PassportStrategy } from "../../../services/auth";
import { CheckIdParam } from "../../middleware/checkIdParam";
import authMiddleware from "../../middleware/auth";

import { IComponentRoutes } from "../helper";
import { uploadAdministrativeDocumentMiddleware } from "./administrative.middleware";
import { AdministrativeDocumentController } from "./administrative.controller";

export class AdministrativeDocumentRoutes implements IComponentRoutes<AdministrativeDocumentController> {
	readonly controller: AdministrativeDocumentController = new AdministrativeDocumentController();
	readonly router: Router = Router();
	readonly checkIdParam: CheckIdParam = new CheckIdParam();
	authService: AuthService;

	constructor(defaultStrategy?: PassportStrategy) {
		this.authService = new AuthService();
		this.initRoutes();
	}

	initRoutes(): void {
		this.router.param("administrativeDocId", this.checkIdParam.checkId);

		// ===== Base endpoints ===== //
		// add a document
		this.router.post(
			"/",
			[authMiddleware, uploadAdministrativeDocumentMiddleware],
			asyncErrorHandler(this.controller.httpAddNewDocument)
		);
		// get all documents
		this.router.get("/", [authMiddleware], asyncErrorHandler(this.controller.httpGetAllDocuments));

		// ===== Single document endpoints ===== //
		// get one document data
		this.router.get("/:administrativeDocId", [authMiddleware], asyncErrorHandler(this.controller.httpGetOneDocument));
		// update document data
		this.router.patch(
			"/:administrativeDocId",
			[
				authMiddleware,
				check(["file_url", "file_id", "upload_by"])
					.not()
					.exists()
					.withMessage((_, { path }) => `route not valid for updating ${path}`),
				this.authService.validateRequest,
			],
			asyncErrorHandler(this.controller.httpUpdateDocumentData)
		);

		// download document
		this.router.get("/:administrativeDocId/:fileName", [], asyncErrorHandler(this.controller.httpDownloadDocFile));
	}
}
