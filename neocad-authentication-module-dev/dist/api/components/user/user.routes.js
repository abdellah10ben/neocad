"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRoutes = void 0;
const express_1 = require("express");
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const express_validator_1 = require("express-validator");
const auth_1 = require("../../../services/auth");
const checkIdParam_1 = require("../../middleware/checkIdParam");
const uploadCSV_1 = require("../../middleware/uploadCSV");
const user_controller_1 = require("./user.controller");
class UserRoutes {
    controller = new user_controller_1.UserController();
    router = (0, express_1.Router)();
    checkIdParam = new checkIdParam_1.CheckIdParam();
    authService;
    constructor(defaultStrategy) {
        this.authService = new auth_1.AuthService();
        this.initRoutes();
    }
    initRoutes() {
        // request params check
        this.router.param("userId", this.checkIdParam.checkId);
        // ===== BASE ENDPOINTS ===== //
        // Add a new user
        this.router.post("/", [], (0, express_async_handler_1.default)(this.controller.httpAddNewUser));
        // get all user list
        this.router.get("/", [], (0, express_async_handler_1.default)(this.controller.httpGetUsersList));
        // route for uploading multiple users via a csv file
        this.router.post("/upload", [uploadCSV_1.uploadCSV, uploadCSV_1.parseCSVMiddleware], (0, express_async_handler_1.default)(this.controller.httpUploadUsers));
        // ===== ROLES ENDPOINTS ===== //
        // get all roles
        this.router.get("/roles", [], (0, express_async_handler_1.default)(this.controller.httpGetRolesList));
        // ===== SINGLE USER ENDPOINTS ===== //
        // get specific user data
        this.router.get("/:userId", [], (0, express_async_handler_1.default)(this.controller.httpGetOneUser));
        // update user data
        this.router.patch("/:userId", [
            (0, express_validator_1.check)(["password", "role", "project_role", "access", "company", "status", "is_verified", "collaborates_in"])
                .not()
                .exists()
                .withMessage((_, { path }) => `route not valid for updating ${path}`),
            this.authService.validateRequest,
        ], (0, express_async_handler_1.default)(this.controller.httpUpdateUserData));
        // update user email
        this.router.patch("/:userId/update-email", [(0, express_validator_1.body)("email").isEmail()], (0, express_async_handler_1.default)(this.controller.httpUpdateUserEmail));
        // update user password
        this.router.patch("/:userId/update-password", [(0, express_validator_1.body)("password").isString()], (0, express_async_handler_1.default)(this.controller.httpUpdateUserPassword));
        // update user role
        this.router.patch("/:userId/update-role", [(0, express_validator_1.body)("role").isString()], (0, express_async_handler_1.default)(this.controller.httpUpdateUserRole));
        // update user project role
        this.router.patch("/:userId/update-project-role", [(0, express_validator_1.body)("project_role").isString()], (0, express_async_handler_1.default)(this.controller.httpUpdateUserProjectRole));
        // update user access
        this.router.patch("/:userId/update-access", [(0, express_validator_1.body)("access").isString()], (0, express_async_handler_1.default)(this.controller.httpUpdateUserAccess));
        // update user status
        this.router.patch("/:userId/update-status", [(0, express_validator_1.body)("status").isString()], (0, express_async_handler_1.default)(this.controller.httpUpdateUserStatus));
        // update user company
        this.router.patch("/:userId/update-company", [(0, express_validator_1.body)("company").isString()], (0, express_async_handler_1.default)(this.controller.httpUpdateUserCompany));
        // update user collaborates in
        this.router.patch("/:userId/update-collaborates-companies", [(0, express_validator_1.body)("collaborates_in").isString()], (0, express_async_handler_1.default)(this.controller.httpUpdateUserCollaboratesCompanies));
        // ===== SINGLE USER PROJECTS - MISSIONS - TASKS ENDPOINTS ===== //
        // get user's projects
        this.router.get("/:userId/projects", [], (0, express_async_handler_1.default)(this.controller.httpGetUserProjects));
        // get user's missions
        this.router.get("/:userId/missions", [], (0, express_async_handler_1.default)(this.controller.httpGetUserMissions));
        // get user's tasks
        this.router.get("/:userId/tasks", [], (0, express_async_handler_1.default)(this.controller.httpGetUserTasks));
    }
}
exports.UserRoutes = UserRoutes;
