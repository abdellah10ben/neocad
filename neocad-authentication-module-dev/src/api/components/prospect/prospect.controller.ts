import { Handler } from "express";
import { StatusCodes } from "http-status-codes";

import { IComponentController } from "../helper";
import { ProspectBusiness } from "./prospect.business";

export class ProspectController implements IComponentController {
	private readonly prospectBusiness: ProspectBusiness = new ProspectBusiness();

	/**
	 * Add a new prospect
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpAddNewProspect: Handler = async (req, res) => {
		const prospect = await this.prospectBusiness.addProspect(req.body);

		return res.status(StatusCodes.CREATED).json({ success: true, results: prospect });
	};

	/**
	 * Get all prospects
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetProspectsList: Handler = async (req, res) => {
		const prospects = await this.prospectBusiness.getAllProspects();

		return res.status(StatusCodes.OK).json({ success: true, results: prospects });
	};

	/**
	 * Get one prospect data by id
	 *
	 * @param req
	 * @param res
	 * @return HTTP response
	 */
	httpGetOneProspectData: Handler = async (req, res) => {
		const { prospectId } = req.params;

		const prospect = await this.prospectBusiness.getOneProspect(prospectId);

		return res.status(StatusCodes.OK).json({ success: true, results: prospect });
	};

	/**
	 * Update prospect data
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpUpdateOneProspectData: Handler = async (req, res) => {
		const { prospectId } = req.params;

		const prospect = await this.prospectBusiness.updateOneProspectData(prospectId, req.body);

		return res.status(StatusCodes.OK).json({ success: true, results: prospect });
	};
}
