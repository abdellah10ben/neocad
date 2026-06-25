import { Handler } from "express";
import { StatusCodes } from "http-status-codes";

import { PhaseBusiness } from "./phase.business";

export class PhaseController {
	private readonly phaseBusiness: PhaseBusiness = new PhaseBusiness();

	/**
	 * Add a new phase
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpAddNewPhase: Handler = async (req, res) => {
		const phase = await this.phaseBusiness.addNewPhase(req.body);

		return res.status(StatusCodes.CREATED).json({ success: true, results: phase });
	};

	/**
	 * Get all phases
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetAllPhases: Handler = async (req, res) => {
		const phases = await this.phaseBusiness.getAllPhases();

		return res.status(StatusCodes.OK).json({ success: true, results: phases });
	};

	/**
	 * Get one phase
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetOnePhase: Handler = async (req, res) => {
		const { phaseId } = req.params;

		const phase = await this.phaseBusiness.getOnePhaseData(phaseId);

		return res.status(StatusCodes.OK).json({ success: true, results: phase });
	};

	/**
	 * Update phase
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpUpdatePhase: Handler = async (req, res) => {
		const { phaseId } = req.params;

		const phase = await this.phaseBusiness.updatePhaseData(phaseId, req.body);

		return res.status(StatusCodes.OK).json({ success: true, results: phase });
	};
}
