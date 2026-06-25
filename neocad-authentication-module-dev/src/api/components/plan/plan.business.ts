import path from "path";
import mongoose, { Types } from "mongoose";
import { StatusCodes } from "http-status-codes";
import CustomAPIError from "../../../errors/customAPIError";
import { env } from "../../../config/global";

import { AbsComponentBusiness } from "../helper";
import { PlanRepository } from "./plan.repository";
import { PlanCategoryRepository } from "./plan-category/plan-category.repository";
import { SheetRepository } from "./sheet/sheet.repository";
import { MissionRepository } from "../mission/mission.repository";
import { ProjectRepository } from "../project/project.repository";

export class PlanBusiness extends AbsComponentBusiness {
	private readonly planRepo: PlanRepository = new PlanRepository();
	private readonly planCategoryRepo: PlanCategoryRepository = new PlanCategoryRepository();
	private readonly sheetRepo: SheetRepository = new SheetRepository();
	private readonly missionRepo: MissionRepository = new MissionRepository();
	private readonly projectRepo: ProjectRepository = new ProjectRepository();

	/**
	 * logic for adding a new plan
	 *
	 * @param planData
	 * @param fileData
	 * @returns new created plan
	 */
	async addNewPlan(planData: any, fileData: any) {
		if (!fileData) {
			throw new CustomAPIError("You must select a file", StatusCodes.BAD_REQUEST);
		}

		// handle plan added from mission
		const missionId = planData.missionId;
		let mission = null;
		if (missionId) {
			mission = await this.missionRepo.readById(missionId)?.exec();
			if (!mission) throw new CustomAPIError("Mssion not found", StatusCodes.NOT_FOUND);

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
			file_url: `http://localhost:4000/api/plans/${newPlan?._id}/sheet/` + fileId + path.extname(filename),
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
	async getAllPlans(filter: any) {
		const { project_id, mission_id } = filter;
		/*if (!project_id && !mission_id) {
			throw new CustomAPIError("You must provide project id or mission id", StatusCodes.BAD_REQUEST);
		}*/

		let plans = null;
		if (project_id) {
			const project = await this.projectRepo.readById(project_id)?.exec();
			if (!project) throw new CustomAPIError("Project not found", StatusCodes.NOT_FOUND);

			plans = await this.planRepo.readAll({ project_id: project_id })?.exec();
		} else if (mission_id) {
			const mission = await this.missionRepo.readById(mission_id)?.exec();
			if (!mission) throw new CustomAPIError("Mission not found", StatusCodes.NOT_FOUND);

			plans = await this.planRepo.readAll({ mission_id: mission_id })?.exec();
		}

		if (filter.zone && filter.level) {
			const res = plans?.filter((plan) => {
				if(plan.zone && plan.level){
					return plan.zone.toString() === filter.zone && plan.level.toString() === filter.level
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
	async getOnePlan(planId: string) {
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
	async updatePlanData(planId: string, planData: any) {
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
	async insertNewSheet(planId: string, fileData: any, userId: Types.ObjectId) {
		const plan = await this.planRepo.readById(planId)?.exec();

		const { id: fileId, filename, uploadDate } = fileData;
		// create sheet instance
		const sheetData = {
			name: fileData.filename || "Test",
			plan_id: plan?._id,
			file_url: `http://localhost:4000/api/plans/${plan?._id}/sheets/` + fileId + path.extname(filename),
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
	async getPlanSheets(planId: string) {
		const planSheets = await this.planRepo.readById(planId)?.select("sheets").populate("sheets").exec();

		return planSheets;
	}

	/**
	 * logic for getting sheet data
	 *
	 * @param sheetId
	 * @returns sheet data
	 */
	async getSheetData(sheetId: string) {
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
	async updateSheetData(sheetId: string, sheetData: any) {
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
	async downloadSheetFile(fileName: string) {
		const mongoClient = mongoose.connection.getClient();
		const db = mongoClient.db(env.DB_NAME);
		const bucket = new mongoose.mongo.GridFSBucket(db, { bucketName: "sheets" });

		const fileId = fileName.split(".")[0];
		const fileObjectId = new mongoose.Types.ObjectId(fileId);
		let downloadStream = bucket.openDownloadStream(fileObjectId);

		return downloadStream;
	}
}
