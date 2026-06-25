"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthRoutes = void 0;
const express_1 = require("express");
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const auth_1 = require("../../../services/auth");
const checkIdParam_1 = require("../../middleware/checkIdParam");
const auth_controller_1 = require("./auth.controller");
class AuthRoutes {
    controller = new auth_controller_1.AuthController();
    router = (0, express_1.Router)();
    checkIdParam = new checkIdParam_1.CheckIdParam();
    authService;
    constructor() {
        this.authService = new auth_1.AuthService();
        this.initRoutes();
    }
    initRoutes() {
        this.router.param("userId", this.checkIdParam.checkId);
        // register new user
        this.router.post("/register", (0, express_async_handler_1.default)(this.controller.httpRegister));
        // authenticate user
        this.router.post("/login", (0, express_async_handler_1.default)(this.controller.httpLogin));
        // refresh token
        this.router.post("/refresh", (0, express_async_handler_1.default)(this.controller.httpRefreshToken));
        // authenticate admin user
        this.router.post("/admin/login", (0, express_async_handler_1.default)(this.controller.httpSignInAdmin));
        // logout (by removing refresh token from bdd)
        this.router.post("/logout", (0, express_async_handler_1.default)(this.controller.httpLogout));
        // get user's last authenticate date
        // TODO add cors protection here later
        this.router.get("/last-authenticate/:userId", [], (0, express_async_handler_1.default)(this.controller.httpGetLastAuthentication));
        // update password first connection
        // TODO add cors protection here later
        this.router.patch("/first-password/:userId", [], (0, express_async_handler_1.default)(this.controller.httpSetFirstPassword));
    }
}
exports.AuthRoutes = AuthRoutes;
