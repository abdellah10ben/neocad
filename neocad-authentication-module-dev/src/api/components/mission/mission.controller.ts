import { Handler } from "express";
import { StatusCodes } from "http-status-codes";

import { MissionBusiness } from "./mission.business";

export class MissionController {
	private readonly missionBusiness: MissionBusiness = new MissionBusiness();

	/**
	 * Add a new mission
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpAddNewMission: Handler = async (req, res) => {
		const mission = await this.missionBusiness.addNewMission(req.body);

		return res.status(StatusCodes.CREATED).json({ success: true, results: mission });
	};

	/**
	 * Get all missions of a project. You must provide a project_id query filter
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetMissionsList: Handler = async (req, res) => {
		const queryFilter = req.query;
		const missions = await this.missionBusiness.getAllMissions(queryFilter);

		return res.status(StatusCodes.OK).json({ success: true, results: missions });
	};

	/**
	 * Get one mission
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetOneMission: Handler = async (req, res) => {
		const { missionId } = req.params;

		const mission = await this.missionBusiness.getOneMission(missionId);

		return res.status(StatusCodes.OK).json({ success: true, results: mission });
	};

	/**
	 * Update mission data
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpUpdateMission: Handler = async (req, res) => {
		const { missionId } = req.params;

		const mission = await this.missionBusiness.updateMissionData(missionId, req.body);

		return res.status(StatusCodes.OK).json({ success: true, results: mission });
	};

	/**
	 * Add a new mission category
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpAddNewMissionCategory: Handler = async (req, res) => {
		const missionCategory = await this.missionBusiness.addNewMissionCategory(req.body);

		return res.status(StatusCodes.CREATED).json({ success: true, results: missionCategory });
	};

	/**
	 * Get all mission categories
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetMissionCategoriesList: Handler = async (req, res) => {
		const queryFilter = req.query;
		const missionCategories = await this.missionBusiness.getAllMissionCategories(queryFilter);

		return res.status(StatusCodes.OK).json({ success: true, results: missionCategories });
	};

	/**
	 * Add a user to a mission
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpAddUserToMission: Handler = async (req, res) => {
		const { missionId } = req.params;
		const { users } = req.body;

		const mission = await this.missionBusiness.addUserToMission(missionId, users);

		return res.status(StatusCodes.OK).json({ success: true, results: mission });
	};

	/**
	 * Add a company to a mission
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpAddCompanyToMission: Handler = async (req, res) => {
		const { missionId } = req.params;
		const { companies } = req.body;

		const mission = await this.missionBusiness.addCompanyToMission(missionId, companies);

		return res.status(StatusCodes.OK).json({ success: true, results: mission });
	};

	/**
	 * Get all mission participants base on ?type=users or ?type=companies
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetMissionParticipants: Handler = async (req, res) => {
		const { missionId } = req.params;
		const { type } = req.query;

		const missionParticipants = await this.missionBusiness.getMissionParticipants(missionId, type);

		return res.status(StatusCodes.OK).json({ success: true, results: missionParticipants });
	};
}
