"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlanController = void 0;
const http_status_codes_1 = require("http-status-codes");
const customAPIError_1 = __importDefault(require("../../../errors/customAPIError"));
const plan_business_1 = require("./plan.business");
class PlanController {
    planBusiness = new plan_business_1.PlanBusiness();
    /**
     * Add a new plan
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddNewPlan = async (req, res) => {
        const fileData = { ...req.file };
        const planData = { ...req.body, upload_by: req.user?._id };
        const newPlan = await this.planBusiness.addNewPlan(planData, fileData);
        return res.status(http_status_codes_1.StatusCodes.CREATED).json({ success: true, msg: "Plan successfully created", results: newPlan });
    };
    /**
     * Get all plans by project id or mission id query
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetAllPlans = async (req, res) => {
        const filter = req.query;
        const plans = await this.planBusiness.getAllPlans(filter);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: plans });
    };
    /**
     * Get one plan data
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetOnePlan = async (req, res) => {
        const { planId } = req.params;
        const plan = await this.planBusiness.getOnePlan(planId);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: plan });
    };
    /**
     * Update plan
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpUpdatePlan = async (req, res) => {
        const { planId } = req.params;
        const planData = { ...req.body };
        const updatedPlan = await this.planBusiness.updatePlanData(planId, planData);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, msg: "Plan successfully updated", results: updatedPlan });
    };
    /**
     * Add a new sheet to a plan
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddNewSheetToPlan = async (req, res) => {
        const { planId } = req.params;
        if (!req.file) {
            throw new customAPIError_1.default("You must select a file", http_status_codes_1.StatusCodes.BAD_REQUEST);
        }
        const userId = req.user?._id;
        const fileData = { ...req.file };
        const createdSheet = await this.planBusiness.insertNewSheet(planId, fileData, userId);
        return res
            .status(http_status_codes_1.StatusCodes.CREATED)
            .json({ success: true, msg: "Sheet successfully created", results: createdSheet });
    };
    /**
     * Get plan's sheets
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetPlanSheets = async (req, res) => {
        const { planId } = req.params;
        const sheets = await this.planBusiness.getPlanSheets(planId);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: sheets });
    };
    /**
     * Get plan's sheet data
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetSheetData = async (req, res) => {
        const { sheetId } = req.params;
        const sheet = await this.planBusiness.getSheetData(sheetId);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: sheet });
    };
    /**
     * Update sheet data
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpUpdateSheetData = async (req, res) => {
        const { sheetId } = req.params;
        const sheetData = { ...req.body };
        const updatedSheet = await this.planBusiness.updateSheetData(sheetId, sheetData);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, msg: "Sheet successfully updated", results: updatedSheet });
    };
    /**
     * Download a sheet file
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpDownloadSheetFile = async (req, res) => {
        const { fileName } = req.params;
        const downloadStream = await this.planBusiness.downloadSheetFile(fileName);
        downloadStream.on("data", function (data) {
            return res.status(http_status_codes_1.StatusCodes.OK).write(data);
        });
        downloadStream.on("error", function (err) {
            return res.status(http_status_codes_1.StatusCodes.NOT_FOUND).json({ success: false, msg: err.message });
        });
        downloadStream.on("end", () => {
            return res.end();
        });
    };
}
exports.PlanController = PlanController;
