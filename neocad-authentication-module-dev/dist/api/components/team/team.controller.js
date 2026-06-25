"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeamController = void 0;
const http_status_codes_1 = require("http-status-codes");
const team_business_1 = require("./team.business");
class TeamController {
    teamBusiness = new team_business_1.TeamBusiness();
    /**
     * Add a new team
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddNewTeam = async (req, res) => {
        const team = await this.teamBusiness.addNewTeam(req.body);
        return res.status(http_status_codes_1.StatusCodes.CREATED).json({ success: true, results: team });
    };
    /**
     * Get all teams
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetAllTeams = async (req, res) => {
        const teams = await this.teamBusiness.getAllTeams();
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: teams });
    };
    /**
     * Get one team
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetOneTeam = async (req, res) => {
        const { teamId } = req.params;
        const team = await this.teamBusiness.getOneTeamData(teamId);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: team });
    };
    /**
     * Update team data
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpUpdateTeamData = async (req, res) => {
        const { teamId } = req.params;
        const team = await this.teamBusiness.updateTeamData(teamId, req.body);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: team });
    };
}
exports.TeamController = TeamController;
