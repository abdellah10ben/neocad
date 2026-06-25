import { Handler } from "express";
import { StatusCodes } from "http-status-codes";
import CustomAPIError from "../../../errors/customAPIError";

import { PlanBusiness } from "./plan.business";

export class PlanController {
	private readonly planBusiness: PlanBusiness = new PlanBusiness();

	/**
	 * Add a new plan
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpAddNewPlan: Handler = async (req, res) => {
		const fileData = { ...req.file };
		const planData = { ...req.body, upload_by: req.user?._id };

		const newPlan = await this.planBusiness.addNewPlan(planData, fileData);

		return res.status(StatusCodes.CREATED).json({ success: true, msg: "Plan successfully created", results: newPlan });
	};

	/**
	 * Get all plans by project id or mission id query
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetAllPlans: Handler = async (req, res) => {
		const filter = req.query;

		const plans = await this.planBusiness.getAllPlans(filter);

		return res.status(StatusCodes.OK).json({ success: true, results: plans });
	};

	/**
	 * Get one plan data
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetOnePlan: Handler = async (req, res) => {
		const { planId } = req.params;

		const plan = await this.planBusiness.getOnePlan(planId);

		return res.status(StatusCodes.OK).json({ success: true, results: plan });
	};

	/**
	 * Update plan
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpUpdatePlan: Handler = async (req, res) => {
		const { planId } = req.params;

		const planData = { ...req.body };

		const updatedPlan = await this.planBusiness.updatePlanData(planId, planData);

		return res.status(StatusCodes.OK).json({ success: true, msg: "Plan successfully updated", results: updatedPlan });
	};

	/**
	 * Add a new sheet to a plan
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpAddNewSheetToPlan: Handler = async (req, res) => {
		const { planId } = req.params;

		if (!req.file) {
			throw new CustomAPIError("You must select a file", StatusCodes.BAD_REQUEST);
		}

		const userId = req.user?._id!;
		const fileData = { ...req.file };

		const createdSheet = await this.planBusiness.insertNewSheet(planId, fileData, userId);

		return res
			.status(StatusCodes.CREATED)
			.json({ success: true, msg: "Sheet successfully created", results: createdSheet });
	};

	/**
	 * Get plan's sheets
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetPlanSheets: Handler = async (req, res) => {
		const { planId } = req.params;

		const sheets = await this.planBusiness.getPlanSheets(planId);

		return res.status(StatusCodes.OK).json({ success: true, results: sheets });
	};

	/**
	 * Get plan's sheet data
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetSheetData: Handler = async (req, res) => {
		const { sheetId } = req.params;

		const sheet = await this.planBusiness.getSheetData(sheetId);

		return res.status(StatusCodes.OK).json({ success: true, results: sheet });
	};

	/**
	 * Update sheet data
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpUpdateSheetData: Handler = async (req, res) => {
		const { sheetId } = req.params;

		const sheetData = { ...req.body };

		const updatedSheet = await this.planBusiness.updateSheetData(sheetId, sheetData);

		return res.status(StatusCodes.OK).json({ success: true, msg: "Sheet successfully updated", results: updatedSheet });
	};

	/**
	 * Download a sheet file
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpDownloadSheetFile: Handler = async (req, res) => {
		const { fileName } = req.params;

		const downloadStream = await this.planBusiness.downloadSheetFile(fileName);

		downloadStream.on("data", function (data) {
			return res.status(StatusCodes.OK).write(data);
		});

		downloadStream.on("error", function (err) {
			return res.status(StatusCodes.NOT_FOUND).json({ success: false, msg: err.message });
		});

		downloadStream.on("end", () => {
			return res.end();
		});
	};
}
