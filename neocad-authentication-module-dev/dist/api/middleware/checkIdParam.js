"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CheckIdParam = void 0;
const http_status_codes_1 = require("http-status-codes");
const customAPIError_1 = __importDefault(require("../../errors/customAPIError"));
const validateIdParam_1 = __importDefault(require("../../validation/validateIdParam"));
const admin_repository_1 = require("../components/admin/admin.repository");
const user_repository_1 = require("../components/user/user.repository");
const company_repository_1 = require("../components/company/company.repository");
const prospect_repository_1 = require("../components/prospect/prospect.repository");
const plan_repository_1 = require("../components/plan/plan.repository");
const sheet_repository_1 = require("../components/plan/sheet/sheet.repository");
const document_repository_1 = require("../components/document/document.repository");
const project_repository_1 = require("../components/project/project.repository");
const mission_repository_1 = require("../components/mission/mission.repository");
const task_repository_1 = require("../components/task/task.repository");
const job_repository_1 = require("../components/job/job.repository");
const phase_repository_1 = require("../components/phase/phase.repository");
const team_repository_1 = require("../components/team/team.repository");
const administrative_repository_1 = require("../components/administrative/administrative.repository");
const lot_repository_1 = require("../components/lot/lot.repository");
class CheckIdParam {
    name;
    repo;
    constructor(name, repo) {
        this.name = name;
        this.repo = repo;
    }
    checkId = async (req, res, next, id, paramName) => {
        // set the repo based on the name
        switch (paramName) {
            case "adminUserId":
                this.repo = new admin_repository_1.AdminUserRepository().repo;
                break;
            case "userId":
                this.repo = new user_repository_1.UserRepository().repo;
                break;
            case "companyId":
                this.repo = new company_repository_1.CompanyRepository().repo;
                break;
            case "jobId":
                this.repo = new job_repository_1.JobRepository().repo;
                break;
            case "teamId":
                this.repo = new team_repository_1.TeamRepository().repo;
                break;
            case "prospectId":
                this.repo = new prospect_repository_1.ProspectRepository().repo;
                break;
            case "phaseId":
                this.repo = new phase_repository_1.PhaseRepository().repo;
                break;
            case "lotId":
                this.repo = new lot_repository_1.LotRepository().repo;
                break;
            case "planId":
                this.repo = new plan_repository_1.PlanRepository().repo;
                break;
            case "sheetId":
                this.repo = new sheet_repository_1.SheetRepository().repo;
                break;
            case "docId":
                this.repo = new document_repository_1.DocumentRepository().repo;
                break;
            case "administrativeDocId":
                this.repo = new administrative_repository_1.AdministrativeDocumentRepository().repo;
                break;
            case "projectId":
                this.repo = new project_repository_1.ProjectRepository().repo;
                break;
            case "missionId":
                this.repo = new mission_repository_1.MissionRepository().repo;
                break;
            case "taskId":
                this.repo = new task_repository_1.TaskRepository().repo;
                break;
            default:
                return next(new customAPIError_1.default("No repository associated with this name"));
        }
        // check if the id is valid
        (0, validateIdParam_1.default)(id);
        // check if exists in the database
        const exists = await this.repo.findById(id);
        if (!exists) {
            return next(new customAPIError_1.default(`${this.repo.modelName} not found in the database with the id : ${id}`, http_status_codes_1.StatusCodes.NOT_FOUND));
        }
        return next();
    };
}
exports.CheckIdParam = CheckIdParam;
