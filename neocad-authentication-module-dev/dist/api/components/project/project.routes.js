"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectRoutes = void 0;
const express_1 = require("express");
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const auth_1 = require("../../../services/auth");
const checkIdParam_1 = require("../../middleware/checkIdParam");
const project_controller_1 = require("./project.controller");
class ProjectRoutes {
    controller = new project_controller_1.ProjectController();
    router = (0, express_1.Router)();
    checkIdParam = new checkIdParam_1.CheckIdParam();
    authService;
    constructor(defaultStrategy) {
        this.authService = new auth_1.AuthService();
        this.initRoutes();
    }
    initRoutes() {
        this.router.param("projectId", this.checkIdParam.checkId);
        // ===== Base endpoints ===== //
        // add new project
        this.router.post("/", [], (0, express_async_handler_1.default)(this.controller.httpAddNewProject));
        // get all projects
        this.router.get("/", [], (0, express_async_handler_1.default)(this.controller.httpGetProjectsList));
        // ===== Project Roles ===== //
        // get all project_roles
        this.router.get("/roles", [], (0, express_async_handler_1.default)(this.controller.httpGetProjectRoles));
        // ===== Project types ===== //
        // add new project type
        this.router.post("/types", [], (0, express_async_handler_1.default)(this.controller.httpAddNewProjectType));
        //get all project types
        this.router.get("/types", [], (0, express_async_handler_1.default)(this.controller.httpGetProjectTypesList));
        // ===== Single Project ===== //
        // get one project
        this.router.get("/:projectId", [], (0, express_async_handler_1.default)(this.controller.httpGetOneProject));
        // update project data
        this.router.patch("/:projectId", [], (0, express_async_handler_1.default)(this.controller.httpUpdateProjectData));
        // ===== Participants ===== //
        // add participant users to project
        this.router.post("/:projectId/users", [], (0, express_async_handler_1.default)(this.controller.httpAddUserToProject));
        // add participant companies to project
        this.router.post("/:projectId/companies", [], (0, express_async_handler_1.default)(this.controller.httpAddCompanyToProject));
        // get all participants of a project (filter by users or companies with the '?type' query params)
        this.router.get("/:projectId/participants", [], (0, express_async_handler_1.default)(this.controller.httpGetProjectParticipants));
        // ===== Zones ===== //
        // add new zone to the project
        this.router.post("/:projectId/zones", [], (0, express_async_handler_1.default)(this.controller.httpAddNewProjectZone));
        // get all zones
        this.router.get("/:projectId/zones", (0, express_async_handler_1.default)(this.controller.httpGetAllProjectZone));
        // ===== LEVELS ===== //
        // add new level to the project
        this.router.post("/:projectId/levels", [], (0, express_async_handler_1.default)(this.controller.httpAddNewProjectLevel));
        // get all levels
        this.router.get("/:projectId/levels", [], (0, express_async_handler_1.default)(this.controller.httpGetAllProjectLevel));
        // ===== LOTS ===== //
        // add new lot to the project
        this.router.post("/:projectId/lots", [], (0, express_async_handler_1.default)(this.controller.httpAddNewProjectLot));
        // get all lots
        this.router.get("/:projectId/lots", [], (0, express_async_handler_1.default)(this.controller.httpGetAllProjectLot));
        // ===== STOCKAGE ZONES ===== //
        // add new stockage zone to the project
        this.router.post("/:projectId/stockage-zones", [], (0, express_async_handler_1.default)(this.controller.httpAddNewProjectStockageZone));
        // get all stockage zones
        this.router.get("/:projectId/stockage-zones", [], (0, express_async_handler_1.default)(this.controller.httpGetAllProjectStockageZone));
    }
}
exports.ProjectRoutes = ProjectRoutes;
