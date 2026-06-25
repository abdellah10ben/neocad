"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminRoutes = void 0;
const express_1 = require("express");
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const auth_1 = require("../../../services/auth");
const checkIdParam_1 = require("../../middleware/checkIdParam");
const admin_controller_1 = require("./admin.controller");
const express_validator_1 = require("express-validator");
class AdminRoutes {
    controller = new admin_controller_1.AdminController();
    router = (0, express_1.Router)();
    checkIdParam = new checkIdParam_1.CheckIdParam();
    authService;
    constructor(defaultStrategy) {
        this.authService = new auth_1.AuthService();
        this.initRoutes();
    }
    initRoutes() {
        // handle routes's id validation
        this.router.param("adminUserId", this.checkIdParam.checkId);
        this.router.param("companyId", this.checkIdParam.checkId);
        // ===== Admin Users endpoints ===== //
        // Add a new admin user
        this.router.post("/users", [], (0, express_async_handler_1.default)(this.controller.httpAddNewAdminUser));
        // Get all admin users
        this.router.get("/users", [], (0, express_async_handler_1.default)(this.controller.httpGetAdminUsersList));
        // ===== Single admin user endpoints ===== //
        // Get an admin user by id
        this.router.get("/users/:adminUserId", [], (0, express_async_handler_1.default)(this.controller.httpGetOneAdminUserDataById));
        // update admin user data
        this.router.patch("/users/:adminUserId", [
            (0, express_validator_1.check)(["email", "password", "role", "status", "is_verified"])
                .not()
                .exists()
                .withMessage((_, { path }) => `route not valid for updating ${path}`),
            this.authService.validateRequest,
        ], (0, express_async_handler_1.default)(this.controller.httpUpdateAdminData));
        // update admin user email
        this.router.patch("/users/:adminUserId/update-email", [(0, express_validator_1.body)("email").isEmail()], (0, express_async_handler_1.default)(this.controller.httpUpdateAdminEmail));
        // update admin user password
        this.router.patch("/users/:adminUserId/update-password", [(0, express_validator_1.body)("password").isString()], (0, express_async_handler_1.default)(this.controller.httpUpdateAdminPassword));
        // update admin user role
        this.router.patch("/users/:adminUserId/update-role", [(0, express_validator_1.body)("role").isString(), (0, express_validator_1.body)("role_title").isString()], (0, express_async_handler_1.default)(this.controller.httpUpdateAdminRole));
        // update admin user status
        this.router.patch("/users/:adminUserId/update-status", [(0, express_validator_1.body)("status").isString()], (0, express_async_handler_1.default)(this.controller.httpUpdateAdminStatus));
        // ===== Admin roles endpoints ===== //
        // Get all roles
        this.router.get("/roles", [], (0, express_async_handler_1.default)(this.controller.httpGetRolesList));
        // ===== Configure company and user endpoints ===== //
        // new company setup
        this.router.post("/setup/companies", [], (0, express_async_handler_1.default)(this.controller.httpSetupCompany));
        // new user setup
        this.router.post("/setup/users", [], (0, express_async_handler_1.default)(this.controller.httpSetupUser));
        // set company administrator
        this.router.patch("/setup/companies/:companyId", [], (0, express_async_handler_1.default)(this.controller.httpSetCompanyAdministrator));
    }
}
exports.AdminRoutes = AdminRoutes;
