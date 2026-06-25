import { Handler } from "express";
import { StatusCodes } from "http-status-codes";

import { TeamBusiness } from "./team.business";

export class TeamController {
	private readonly teamBusiness: TeamBusiness = new TeamBusiness();

	/**
	 * Add a new team
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpAddNewTeam: Handler = async (req, res) => {
		const team = await this.teamBusiness.addNewTeam(req.body);

		return res.status(StatusCodes.CREATED).json({ success: true, results: team });
	};

	/**
	 * Get all teams
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetAllTeams: Handler = async (req, res) => {
		const teams = await this.teamBusiness.getAllTeams();

		return res.status(StatusCodes.OK).json({ success: true, results: teams });
	};

	/**
	 * Get one team
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetOneTeam: Handler = async (req, res) => {
		const { teamId } = req.params;

		const team = await this.teamBusiness.getOneTeamData(teamId);

		return res.status(StatusCodes.OK).json({ success: true, results: team });
	};

	/**
	 * Update team data
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpUpdateTeamData: Handler = async (req, res) => {
		const { teamId } = req.params;

		const team = await this.teamBusiness.updateTeamData(teamId, req.body);

		return res.status(StatusCodes.OK).json({ success: true, results: team });
	};
}
