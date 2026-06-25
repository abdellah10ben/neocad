"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerApiRoutes = void 0;
const express_1 = require("express");
const auth_1 = __importDefault(require("../middleware/auth"));
const adminAuth_1 = __importDefault(require("../middleware/adminAuth"));
const admin_routes_1 = require("./admin/admin.routes");
const auth_routes_1 = require("./auth/auth.routes");
const company_routes_1 = require("./company/company.routes");
const job_routes_1 = require("./job/job.routes");
const module_routes_1 = require("./module/module.routes");
const phase_routes_1 = require("./phase/phase.routes");
const plan_routes_1 = require("./plan/plan.routes");
const priority_routes_1 = require("./priority/priority.routes");
const prospect_routes_1 = require("./prospect/prospect.routes");
const status_routes_1 = require("./status/status.routes");
const tags_routes_1 = require("./tags/tags.routes");
const team_routes_1 = require("./team/team.routes");
const user_routes_1 = require("./user/user.routes");
const document_routes_1 = require("./document/document.routes");
const project_routes_1 = require("./project/project.routes");
const mission_routes_1 = require("./mission/mission.routes");
const task_routes_1 = require("./task/task.routes");
const administrative_routes_1 = require("./administrative/administrative.routes");
/**
 * Load all api routes
 *
 * @returns Router
 */
function registerApiRoutes() {
    const api = (0, express_1.Router)();
    api.use("/auth", new auth_routes_1.AuthRoutes().router);
    api.use("/admin", [adminAuth_1.default], new admin_routes_1.AdminRoutes().router);
    api.use("/prospects", [adminAuth_1.default], new prospect_routes_1.ProspectRoutes().router);
    api.use("/companies", [auth_1.default], new company_routes_1.CompanyRoutes().router);
    api.use("/users", [auth_1.default], new user_routes_1.UserRoutes().router);
    api.use("/teams", [auth_1.default], new team_routes_1.TeamRoutes().router);
    api.use("/modules", [adminAuth_1.default], new module_routes_1.ModuleRoutes().router);
    api.use("/status", [auth_1.default], new status_routes_1.StatusRoutes().router);
    api.use("/phases", [auth_1.default], new phase_routes_1.PhaseRoutes().router);
    api.use("/priorities", [auth_1.default], new priority_routes_1.PriorityRoutes().router);
    api.use("/tags", [auth_1.default], new tags_routes_1.TagsRoutes().router);
    api.use("/jobs", [auth_1.default], new job_routes_1.JobRoutes().router);
    api.use("/plans", [], new plan_routes_1.PlanRoutes().router);
    api.use("/documents", [], new document_routes_1.DocumentRoutes().router);
    api.use("/administrative-docs", [], new administrative_routes_1.AdministrativeDocumentRoutes().router);
    api.use("/projects", [auth_1.default], new project_routes_1.ProjectRoutes().router);
    api.use("/missions", [auth_1.default], new mission_routes_1.MissionRoutes().router);
    api.use("/tasks", [auth_1.default], new task_routes_1.TaskRoutes().router);
    return api;
}
exports.registerApiRoutes = registerApiRoutes;
