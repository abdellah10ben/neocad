"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdministrativeDocumentRoutes = void 0;
const express_1 = require("express");
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const express_validator_1 = require("express-validator");
const auth_1 = require("../../../services/auth");
const checkIdParam_1 = require("../../middleware/checkIdParam");
const auth_2 = __importDefault(require("../../middleware/auth"));
const administrative_middleware_1 = require("./administrative.middleware");
const administrative_controller_1 = require("./administrative.controller");
class AdministrativeDocumentRoutes {
    controller = new administrative_controller_1.AdministrativeDocumentController();
    router = (0, express_1.Router)();
    checkIdParam = new checkIdParam_1.CheckIdParam();
    authService;
    constructor(defaultStrategy) {
        this.authService = new auth_1.AuthService();
        this.initRoutes();
    }
    initRoutes() {
        this.router.param("administrativeDocId", this.checkIdParam.checkId);
        // ===== Base endpoints ===== //
        // add a document
        this.router.post("/", [auth_2.default, administrative_middleware_1.uploadAdministrativeDocumentMiddleware], (0, express_async_handler_1.default)(this.controller.httpAddNewDocument));
        // get all documents
        this.router.get("/", [auth_2.default], (0, express_async_handler_1.default)(this.controller.httpGetAllDocuments));
        // ===== Single document endpoints ===== //
        // get one document data
        this.router.get("/:administrativeDocId", [auth_2.default], (0, express_async_handler_1.default)(this.controller.httpGetOneDocument));
        // update document data
        this.router.patch("/:administrativeDocId", [
            auth_2.default,
            (0, express_validator_1.check)(["file_url", "file_id", "upload_by"])
                .not()
                .exists()
                .withMessage((_, { path }) => `route not valid for updating ${path}`),
            this.authService.validateRequest,
        ], (0, express_async_handler_1.default)(this.controller.httpUpdateDocumentData));
        // download document
        this.router.get("/:administrativeDocId/:fileName", [], (0, express_async_handler_1.default)(this.controller.httpDownloadDocFile));
    }
}
exports.AdministrativeDocumentRoutes = AdministrativeDocumentRoutes;
