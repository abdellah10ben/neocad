"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MissionController = void 0;
const http_status_codes_1 = require("http-status-codes");
const mission_business_1 = require("./mission.business");
class MissionController {
    missionBusiness = new mission_business_1.MissionBusiness();
    /**
     * Add a new mission
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddNewMission = async (req, res) => {
        const mission = await this.missionBusiness.addNewMission(req.body);
        return res.status(http_status_codes_1.StatusCodes.CREATED).json({ success: true, results: mission });
    };
    /**
     * Get all missions of a project. You must provide a project_id query filter
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetMissionsList = async (req, res) => {
        const queryFilter = req.query;
        const missions = await this.missionBusiness.getAllMissions(queryFilter);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: missions });
    };
    /**
     * Get one mission
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetOneMission = async (req, res) => {
        const { missionId } = req.params;
        const mission = await this.missionBusiness.getOneMission(missionId);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: mission });
    };
    /**
     * Update mission data
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpUpdateMission = async (req, res) => {
        const { missionId } = req.params;
        const mission = await this.missionBusiness.updateMissionData(missionId, req.body);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: mission });
    };
    /**
     * Add a new mission category
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddNewMissionCategory = async (req, res) => {
        const missionCategory = await this.missionBusiness.addNewMissionCategory(req.body);
        return res.status(http_status_codes_1.StatusCodes.CREATED).json({ success: true, results: missionCategory });
    };
    /**
     * Get all mission categories
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetMissionCategoriesList = async (req, res) => {
        const queryFilter = req.query;
        const missionCategories = await this.missionBusiness.getAllMissionCategories(queryFilter);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: missionCategories });
    };
    /**
     * Add a user to a mission
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddUserToMission = async (req, res) => {
        const { missionId } = req.params;
        const { users } = req.body;
        const mission = await this.missionBusiness.addUserToMission(missionId, users);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: mission });
    };
    /**
     * Add a company to a mission
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddCompanyToMission = async (req, res) => {
        const { missionId } = req.params;
        const { companies } = req.body;
        const mission = await this.missionBusiness.addCompanyToMission(missionId, companies);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: mission });
    };
    /**
     * Get all mission participants base on ?type=users or ?type=companies
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetMissionParticipants = async (req, res) => {
        const { missionId } = req.params;
        const { type } = req.query;
        const missionParticipants = await this.missionBusiness.getMissionParticipants(missionId, type);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: missionParticipants });
    };
}
exports.MissionController = MissionController;
