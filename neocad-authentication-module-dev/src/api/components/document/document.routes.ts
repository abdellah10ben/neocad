import { Router } from "express";
import asyncErrorHandler from "express-async-handler";
import { check } from "express-validator";
import { AuthService, PassportStrategy } from "../../../services/auth";
import { CheckIdParam } from "../../middleware/checkIdParam";
import authMiddleware from "../../middleware/auth";

import { IComponentRoutes } from "../helper";
import { DocumentController } from "./document.controller";

import { uploadDocumentMiddleware } from "./document.middleware";

export class DocumentRoutes implements IComponentRoutes<DocumentController> {
	readonly controller: DocumentController = new DocumentController();
	readonly router: Router = Router();
	readonly checkIdParam: CheckIdParam = new CheckIdParam();
	authService: AuthService;

	constructor(defaultStrategy?: PassportStrategy) {
		this.authService = new AuthService();
		this.initRoutes();
	}

	initRoutes(): void {
		this.router.param("docId", this.checkIdParam.checkId);

		// ===== Base endpoints ===== //
		// add a document
		this.router.post(
			"/",
			[authMiddleware, uploadDocumentMiddleware],
			asyncErrorHandler(this.controller.httpAddNewDocument)
		);
		// get all documents
		this.router.get("/", [authMiddleware], asyncErrorHandler(this.controller.httpGetAllDocuments));

		// add a document category
		this.router.post("/categories", [authMiddleware], asyncErrorHandler(this.controller.httpAddNewDocumentCategory));
		// get documents categories
		this.router.get("/categories", [authMiddleware], asyncErrorHandler(this.controller.httpGetDocumentsCategories));

		// ===== Single document endpoints ===== //
		// get one document data
		this.router.get("/:docId", [authMiddleware], asyncErrorHandler(this.controller.httpGetOneDocument));
		// update document data
		this.router.patch(
			"/:docId",
			[
				authMiddleware,
				check(["file_url", "file_id", "upload_by", "version", "versions"])
					.not()
					.exists()
					.withMessage((_, { path }) => `route not valid for updating ${path}`),
				this.authService.validateRequest,
			],
			asyncErrorHandler(this.controller.httpUpdateDocumentData)
		);
		// upload new doc version
		this.router.post(
			"/:docId/new",
			[authMiddleware, uploadDocumentMiddleware],
			asyncErrorHandler(this.controller.httpUploadNewDocVersion)
		);

		// download document
		this.router.get("/:docId/:fileName", [], asyncErrorHandler(this.controller.httpDownloadDocFile));
	}
}
