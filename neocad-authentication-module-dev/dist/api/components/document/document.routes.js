"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentRoutes = void 0;
const express_1 = require("express");
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const express_validator_1 = require("express-validator");
const auth_1 = require("../../../services/auth");
const checkIdParam_1 = require("../../middleware/checkIdParam");
const auth_2 = __importDefault(require("../../middleware/auth"));
const document_controller_1 = require("./document.controller");
const document_middleware_1 = require("./document.middleware");
class DocumentRoutes {
    controller = new document_controller_1.DocumentController();
    router = (0, express_1.Router)();
    checkIdParam = new checkIdParam_1.CheckIdParam();
    authService;
    constructor(defaultStrategy) {
        this.authService = new auth_1.AuthService();
        this.initRoutes();
    }
    initRoutes() {
        this.router.param("docId", this.checkIdParam.checkId);
        // ===== Base endpoints ===== //
        // add a document
        this.router.post("/", [auth_2.default, document_middleware_1.uploadDocumentMiddleware], (0, express_async_handler_1.default)(this.controller.httpAddNewDocument));
        // get all documents
        this.router.get("/", [auth_2.default], (0, express_async_handler_1.default)(this.controller.httpGetAllDocuments));
        // add a document category
        this.router.post("/categories", [auth_2.default], (0, express_async_handler_1.default)(this.controller.httpAddNewDocumentCategory));
        // get documents categories
        this.router.get("/categories", [auth_2.default], (0, express_async_handler_1.default)(this.controller.httpGetDocumentsCategories));
        // ===== Single document endpoints ===== //
        // get one document data
        this.router.get("/:docId", [auth_2.default], (0, express_async_handler_1.default)(this.controller.httpGetOneDocument));
        // update document data
        this.router.patch("/:docId", [
            auth_2.default,
            (0, express_validator_1.check)(["file_url", "file_id", "upload_by", "version", "versions"])
                .not()
                .exists()
                .withMessage((_, { path }) => `route not valid for updating ${path}`),
            this.authService.validateRequest,
        ], (0, express_async_handler_1.default)(this.controller.httpUpdateDocumentData));
        // upload new doc version
        this.router.post("/:docId/new", [auth_2.default, document_middleware_1.uploadDocumentMiddleware], (0, express_async_handler_1.default)(this.controller.httpUploadNewDocVersion));
        // download document
        this.router.get("/:docId/:fileName", [], (0, express_async_handler_1.default)(this.controller.httpDownloadDocFile));
    }
}
exports.DocumentRoutes = DocumentRoutes;
