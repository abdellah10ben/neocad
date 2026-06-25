import { Router } from "express";
import authMiddleware from "../middleware/auth";
import adminAuthMiddleware from "../middleware/adminAuth";

import { AdminRoutes } from "./admin/admin.routes";
import { AuthRoutes } from "./auth/auth.routes";
import { CompanyRoutes } from "./company/company.routes";
import { JobRoutes } from "./job/job.routes";
import { ModuleRoutes } from "./module/module.routes";
import { PhaseRoutes } from "./phase/phase.routes";
import { PlanRoutes } from "./plan/plan.routes";
import { PriorityRoutes } from "./priority/priority.routes";
import { ProspectRoutes } from "./prospect/prospect.routes";
import { StatusRoutes } from "./status/status.routes";
import { TagsRoutes } from "./tags/tags.routes";
import { TeamRoutes } from "./team/team.routes";
import { UserRoutes } from "./user/user.routes";
import { DocumentRoutes } from "./document/document.routes";
import { ProjectRoutes } from "./project/project.routes";
import { MissionRoutes } from "./mission/mission.routes";
import { TaskRoutes } from "./task/task.routes";
import { AdministrativeDocumentRoutes } from "./administrative/administrative.routes";

/**
 * Load all api routes
 *
 * @returns Router
 */
export function registerApiRoutes(): Router {
	const api: Router = Router();

	api.use("/auth", new AuthRoutes().router);
	api.use("/admin", [adminAuthMiddleware], new AdminRoutes().router);
	api.use("/prospects", [adminAuthMiddleware], new ProspectRoutes().router);
	api.use("/companies", [authMiddleware], new CompanyRoutes().router);
	api.use("/users", [authMiddleware], new UserRoutes().router);

	api.use("/teams", [authMiddleware], new TeamRoutes().router);
	api.use("/modules", [adminAuthMiddleware], new ModuleRoutes().router);
	api.use("/status", [authMiddleware], new StatusRoutes().router);
	api.use("/phases", [authMiddleware], new PhaseRoutes().router);
	api.use("/priorities", [authMiddleware], new PriorityRoutes().router);
	api.use("/tags", [authMiddleware], new TagsRoutes().router);
	api.use("/jobs", [authMiddleware], new JobRoutes().router);

	api.use("/plans", [], new PlanRoutes().router);
	api.use("/documents", [], new DocumentRoutes().router);
	api.use("/administrative-docs", [], new AdministrativeDocumentRoutes().router);

	api.use("/projects", [authMiddleware], new ProjectRoutes().router);
	api.use("/missions", [authMiddleware], new MissionRoutes().router);
	api.use("/tasks", [authMiddleware], new TaskRoutes().router);

	return api;
}
