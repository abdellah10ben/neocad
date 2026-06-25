"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProspectRoutes = void 0;
const express_1 = require("express");
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const auth_1 = require("../../../services/auth");
const checkIdParam_1 = require("../../middleware/checkIdParam");
const prospect_controller_1 = require("./prospect.controller");
class ProspectRoutes {
    controller = new prospect_controller_1.ProspectController();
    router = (0, express_1.Router)();
    checkIdParam = new checkIdParam_1.CheckIdParam();
    authService;
    constructor(defaultStrategy) {
        this.authService = new auth_1.AuthService();
        this.initRoutes();
    }
    initRoutes() {
        // handle routes's id validation
        this.router.param("prospectId", this.checkIdParam.checkId);
        // ===== BASE ENDPOINTS ===== //
        this.router
            .route("/")
            // add a new prospect
            .post((0, express_async_handler_1.default)(this.controller.httpAddNewProspect))
            // get all prospects
            .get((0, express_async_handler_1.default)(this.controller.httpGetProspectsList));
        // ===== SINGLE PROSPECT ENDPOINTS ===== //
        this.router
            .route("/:prospectId")
            // get one prospect
            .get((0, express_async_handler_1.default)(this.controller.httpGetOneProspectData))
            .patch((0, express_async_handler_1.default)(this.controller.httpUpdateOneProspectData));
    }
}
exports.ProspectRoutes = ProspectRoutes;
