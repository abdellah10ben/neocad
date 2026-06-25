"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PriorityRoutes = void 0;
const express_1 = require("express");
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const auth_1 = require("../../../services/auth");
const priority_controller_1 = require("./priority.controller");
class PriorityRoutes {
    controller = new priority_controller_1.PriorityController();
    router = (0, express_1.Router)();
    authService;
    constructor(defaultStrategy) {
        this.authService = new auth_1.AuthService();
        this.initRoutes();
    }
    initRoutes() {
        // ===== BASE ENDPOINTS ===== //
        // add new priority
        this.router.post("/", (0, express_async_handler_1.default)(this.controller.httpAddNewPriority));
        // get all priorities
        this.router.get("/", (0, express_async_handler_1.default)(this.controller.httpGetAllPriorities));
    }
}
exports.PriorityRoutes = PriorityRoutes;
