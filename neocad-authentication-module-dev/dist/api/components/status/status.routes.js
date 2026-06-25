"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StatusRoutes = void 0;
const express_1 = require("express");
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const auth_1 = require("../../../services/auth");
const status_controller_1 = require("./status.controller");
class StatusRoutes {
    controller = new status_controller_1.StatusController();
    router = (0, express_1.Router)();
    authService;
    constructor(defaultStrategy) {
        this.authService = new auth_1.AuthService();
        this.initRoutes();
    }
    initRoutes() {
        // ===== BASE ENDPOINTS ===== //
        // add a new status
        this.router.post("/", [], (0, express_async_handler_1.default)(this.controller.httpAddNewStatus));
        // get all statuses (all or filtered by query param '?type')
        this.router.get("/", [], (0, express_async_handler_1.default)(this.controller.httpGetAllStatus));
    }
}
exports.StatusRoutes = StatusRoutes;
