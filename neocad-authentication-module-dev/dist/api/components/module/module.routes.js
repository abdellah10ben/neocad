"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModuleRoutes = void 0;
const express_1 = require("express");
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const auth_1 = require("../../../services/auth");
const module_controller_1 = require("./module.controller");
class ModuleRoutes {
    controller = new module_controller_1.ModuleController();
    router = (0, express_1.Router)();
    authService;
    constructor(defaultStrategy) {
        this.authService = new auth_1.AuthService();
        this.initRoutes();
    }
    initRoutes() {
        // ===== BASE ENDPOINTS ===== //
        // add new module
        this.router.post("/", (0, express_async_handler_1.default)(this.controller.httpAddNewModule));
        // get all modules
        this.router.get("/", (0, express_async_handler_1.default)(this.controller.httpGetModulesList));
    }
}
exports.ModuleRoutes = ModuleRoutes;
