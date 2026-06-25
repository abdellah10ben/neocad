"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlanRoutes = void 0;
const express_1 = require("express");
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const auth_1 = require("../../../services/auth");
const checkIdParam_1 = require("../../middleware/checkIdParam");
const plan_middleware_1 = require("./plan.middleware");
const auth_2 = __importDefault(require("../../middleware/auth"));
const plan_controller_1 = require("./plan.controller");
class PlanRoutes {
    controller = new plan_controller_1.PlanController();
    router = (0, express_1.Router)();
    checkIdParam = new checkIdParam_1.CheckIdParam();
    authService;
    constructor() {
        this.authService = new auth_1.AuthService();
        this.initRoutes();
    }
    initRoutes() {
        // request params check
        this.router.param("planId", this.checkIdParam.checkId);
        this.router.param("sheetId", this.checkIdParam.checkId);
        // ===== Base endpoints ===== //
        // add a plan
        this.router.post("/", [auth_2.default, plan_middleware_1.uploadPlanMiddleware], (0, express_async_handler_1.default)(this.controller.httpAddNewPlan));
        // get all plans
        this.router.get("/", [auth_2.default], (0, express_async_handler_1.default)(this.controller.httpGetAllPlans));
        // ===== Single plan endpoints ===== //
        // get one plan data
        this.router.get("/:planId", [auth_2.default], (0, express_async_handler_1.default)(this.controller.httpGetOnePlan));
        // update plan data
        this.router.patch("/:planId", [auth_2.default], (0, express_async_handler_1.default)(this.controller.httpUpdatePlan));
        // ===== Plan's sheet(s) endpoints ===== //
        // Add a sheet to plan
        this.router.post("/:planId/sheets", [auth_2.default, plan_middleware_1.uploadPlanMiddleware], (0, express_async_handler_1.default)(this.controller.httpAddNewSheetToPlan));
        // get a plan's sheets
        this.router.get("/:planId/sheets", [auth_2.default], (0, express_async_handler_1.default)(this.controller.httpGetPlanSheets));
        // get a sheet data
        this.router.get("/:planId/sheets/:sheetId", [auth_2.default], (0, express_async_handler_1.default)(this.controller.httpGetSheetData));
        // update sheet data
        this.router.patch("/:planId/sheets/:sheetId", [auth_2.default], (0, express_async_handler_1.default)(this.controller.httpUpdateSheetData));
        // download a sheet file
        this.router.get("/:planId/sheet/:fileName", [], (0, express_async_handler_1.default)(this.controller.httpDownloadSheetFile));
    }
}
exports.PlanRoutes = PlanRoutes;
