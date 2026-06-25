import { Handler } from "express";
import { StatusCodes } from "http-status-codes";

import { AuthService } from "../../../services/auth";
import { PriorityBusiness } from "./priority.business";

export class PriorityController {
	private readonly authService: AuthService = new AuthService();
	private readonly priorityBusiness: PriorityBusiness = new PriorityBusiness();

	/**
	 * Add a new priority
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpAddNewPriority: Handler = async (req, res) => {
		const priority = await this.priorityBusiness.addNewPriority(req.body);

		return res.status(StatusCodes.CREATED).json({ success: true, results: priority });
	};

	/**
	 * Get all priorities
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetAllPriorities: Handler = async (req, res) => {
		const priorities = await this.priorityBusiness.getAllPriorities();

		return res.status(StatusCodes.OK).json({ success: true, results: priorities });
	};
}
