import { Handler } from "express";
import { StatusCodes } from "http-status-codes";

import { AuthService } from "../../../services/auth";
import { StatusBusiness } from "./status.business";

export class StatusController {
	private readonly authService: AuthService = new AuthService();
	private readonly statusBusiness: StatusBusiness = new StatusBusiness();

	httpAddNewStatus: Handler = async (req, res) => {
		const status = await this.statusBusiness.addNewStatus(req.body);

		return res.status(StatusCodes.CREATED).json({ success: true, results: status });
	};

	httpGetAllStatus: Handler = async (req, res) => {
		const { type } = req.query;
		const statuses = await this.statusBusiness.getAllStatus(type as string);

		return res.status(StatusCodes.OK).json({ success: true, results: statuses });
	};
}
