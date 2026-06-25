import { Handler } from "express";
import { StatusCodes } from "http-status-codes";

import { ModuleBusiness } from "./module.business";

export class ModuleController {
	private readonly moduleBusiness: ModuleBusiness = new ModuleBusiness();

	/**
	 * Add a new module
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpAddNewModule: Handler = async (req, res) => {
		const module = await this.moduleBusiness.addNewModule(req.body);

		return res.status(StatusCodes.CREATED).json({ success: true, results: module });
	};

	/**
	 * Get all modules
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetModulesList: Handler = async (req, res) => {
		const modules = await this.moduleBusiness.getAllModules();

		return res.status(StatusCodes.OK).json({ success: true, results: modules });
	};
}
