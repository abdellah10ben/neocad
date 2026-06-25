"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlanBusiness = void 0;
const path_1 = __importDefault(require("path"));
const mongoose_1 = __importDefault(require("mongoose"));
const http_status_codes_1 = require("http-status-codes");
const customAPIError_1 = __importDefault(require("../../../errors/customAPIError"));
const global_1 = require("../../../config/global");
const helper_1 = require("../helper");
const plan_repository_1 = require("./plan.repository");
const plan_category_repository_1 = require("./plan-category/plan-category.repository");
const sheet_repository_1 = require("./sheet/sheet.repository");
const mission_repository_1 = require("../mission/mission.repository");
const project_repository_1 = require("../project/project.repository");
class PlanBusiness extends helper_1.AbsComponentBusiness {
    planRepo = new plan_repository_1.PlanRepository();
    planCategoryRepo = new plan_category_repository_1.PlanCategoryRepository();
    sheetRepo = new sheet_repository_1.SheetRepository();
    missionRepo = new mission_repository_1.MissionRepository();
    projectRepo = new project_repository_1.ProjectRepository();
    /**
     * logic for adding a new plan
     *
     * @param planData
     * @param fileData
     * @returns new created plan
     */
    async addNewPlan(planData, fileData) {
        if (!fileData) {
            throw new customAPIError_1.default("You must select a file", http_status_codes_1.StatusCodes.BAD_REQUEST);
        }
        // handle plan added from mission
        const missionId = planData.missionId;
        let mission = null;
        if (missionId) {
            mission = await this.missionRepo.readById(missionId)?.exec();
            if (!mission)
                throw new customAPIError_1.default("Mssion not found", http_status_codes_1.StatusCodes.NOT_FOUND);
            planData.mission_id = mission._id;
            planData.project_id = mission.project_id;
        }
        // create plan
        const newPlan = await this.planRepo.createOne(planData)?.save();
        const { id: fileId, filename, uploadDate } = fileData;
        // create sheet instance
        const sheetData = {
            name: newPlan?.name + " - sheet",
            plan_id: newPlan?._id,
            file_url: `http://localhost:4000/api/plans/${newPlan?._id}/sheet/` + fileId + path_1.default.extname(filename),
            file_id: fileId,
            upload_by: planData.upload_by,
            is_current_sheet: true,
            version_date: uploadDate,
        };
        const newSheet = await this.sheetRepo.createOne(sheetData)?.save();
        // add sheet to plan
        if (newSheet && newPlan) {
            newPlan.sheets.push(newSheet?._id);
            newPlan.active_sheet = newSheet?._id;
        }
        await newPlan?.save();
        return newPlan;
    }
    /**
     * logic for getting all plans by project id or mission id
     *
     * @param filter
     * @returns plans
     */
    async getAllPlans(filter) {
        const { project_id, mission_id } = filter;
        /*if (!project_id && !mission_id) {
            throw new CustomAPIError("You must provide project id or mission id", StatusCodes.BAD_REQUEST);
        }*/
        let plans = null;
        if (project_id) {
            const project = await this.projectRepo.readById(project_id)?.exec();
            if (!project)
                throw new customAPIError_1.default("Project not found", http_status_codes_1.StatusCodes.NOT_FOUND);
            plans = await this.planRepo.readAll({ project_id: project_id })?.exec();
        }
        else if (mission_id) {
            const mission = await this.missionRepo.readById(mission_id)?.exec();
            if (!mission)
                throw new customAPIError_1.default("Mission not found", http_status_codes_1.StatusCodes.NOT_FOUND);
            plans = await this.planRepo.readAll({ mission_id: mission_id })?.exec();
        }
        if (filter.zone && filter.level) {
            const res = plans?.filter((plan) => {
                if (plan.zone && plan.level) {
                    return plan.zone.toString() === filter.zone && plan.level.toString() === filter.level;
                }
            });
            return res;
        }
        return plans;
    }
    /**
     * logic for getting one plan data
     *
     * @param planId
     * @returns plan data
     */
    async getOnePlan(planId) {
        const plan = await this.planRepo
            .readById(planId)
            ?.lean()
            ?.populate("plan_category sheets active_sheet upload_by validate_by")
            .exec();
        return plan;
    }
    /**
     * logic for updating plan data
     *
     * @param planId
     * @param planData
     * @returns updated plan
     */
    async updatePlanData(planId, planData) {
        const plan = await this.planRepo.readById(planId)?.exec();
        if (plan) {
            Object.assign(plan, planData);
            const updatedPlan = await plan.save();
            return updatedPlan;
        }
    }
    /**
     * logic for inserting a new sheet to a plan
     *
     * @param planId
     * @param fileData
     * @param userId
     * @returns new created sheet
     */
    async insertNewSheet(planId, fileData, userId) {
        const plan = await this.planRepo.readById(planId)?.exec();
        const { id: fileId, filename, uploadDate } = fileData;
        // create sheet instance
        const sheetData = {
            name: fileData.filename || "Test",
            plan_id: plan?._id,
            file_url: `http://localhost:4000/api/plans/${plan?._id}/sheets/` + fileId + path_1.default.extname(filename),
            file_id: fileId,
            upload_by: userId,
            is_current_sheet: true,
            version_date: uploadDate,
        };
        const newSheet = await this.sheetRepo.createOne(sheetData)?.save();
        if (newSheet) {
            plan?.sheets.push(newSheet._id);
        }
        await plan?.save();
        return newSheet;
    }
    /**
     * logic for getting plan's sheets
     *
     * @param planId
     * @returns plan sheets
     */
    async getPlanSheets(planId) {
        const planSheets = await this.planRepo.readById(planId)?.select("sheets").populate("sheets").exec();
        return planSheets;
    }
    /**
     * logic for getting sheet data
     *
     * @param sheetId
     * @returns sheet data
     */
    async getSheetData(sheetId) {
        const sheet = await this.sheetRepo.readById(sheetId)?.exec();
        return sheet;
    }
    /**
     * logic for updating sheet data
     *
     * @param sheetId
     * @param sheetData
     * @returns updated sheet
     */
    async updateSheetData(sheetId, sheetData) {
        const sheet = await this.sheetRepo.readById(sheetId)?.exec();
        if (sheet) {
            Object.assign(sheet, sheetData);
            const updatedSheet = await sheet.save();
            return updatedSheet;
        }
    }
    /**
     * logic for getting plan's current sheet
     *
     * @param filename
     * @returns download file stream
     */
    async downloadSheetFile(fileName) {
        const mongoClient = mongoose_1.default.connection.getClient();
        const db = mongoClient.db(global_1.env.DB_NAME);
        const bucket = new mongoose_1.default.mongo.GridFSBucket(db, { bucketName: "sheets" });
        const fileId = fileName.split(".")[0];
        const fileObjectId = new mongoose_1.default.Types.ObjectId(fileId);
        let downloadStream = bucket.openDownloadStream(fileObjectId);
        return downloadStream;
    }
}
exports.PlanBusiness = PlanBusiness;
