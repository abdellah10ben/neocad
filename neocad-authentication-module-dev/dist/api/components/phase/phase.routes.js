"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhaseRoutes = void 0;
const express_1 = require("express");
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const auth_1 = require("../../../services/auth");
const checkIdParam_1 = require("../../middleware/checkIdParam");
const phase_controller_1 = require("./phase.controller");
class PhaseRoutes {
    controller = new phase_controller_1.PhaseController();
    router = (0, express_1.Router)();
    checkIdParam = new checkIdParam_1.CheckIdParam();
    authService;
    constructor(defaultStrategy) {
        this.authService = new auth_1.AuthService();
        this.initRoutes();
    }
    initRoutes() {
        // request params check
        this.router.param("phaseId", this.checkIdParam.checkId);
        // ===== BASE ENDPOINTS ===== //
        // Add new phase
        this.router.post("/", [], (0, express_async_handler_1.default)(this.controller.httpAddNewPhase));
        // Get all phases
        this.router.get("/", [], (0, express_async_handler_1.default)(this.controller.httpGetAllPhases));
        // ===== SINGLE PHASE ENDPOINTS ===== //
        // Get specific phase
        this.router.get("/:phaseId", [], (0, express_async_handler_1.default)(this.controller.httpGetOnePhase));
        // Update specific phase
        this.router.patch("/:phaseId", [], (0, express_async_handler_1.default)(this.controller.httpUpdatePhase));
    }
}
exports.PhaseRoutes = PhaseRoutes;
