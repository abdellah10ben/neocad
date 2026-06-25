import { Handler } from "express";
import { StatusCodes } from "http-status-codes";

import { AuthService } from "../../../services/auth";
import { JobBusiness } from "./job.business";

export class JobController {
	private readonly authService: AuthService = new AuthService();
	private readonly jobBusiness: JobBusiness = new JobBusiness();

	/**
	 * Add a new job
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpAddNewJob: Handler = async (req, res) => {
		const job = await this.jobBusiness.addNewJob(req.body);

		return res.status(StatusCodes.CREATED).json({ success: true, results: job });
	};

	/**
	 * Get all jobs
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetAllJobs: Handler = async (req, res) => {
		const jobs = await this.jobBusiness.getAllJobs();

		return res.status(StatusCodes.OK).json({ success: true, results: jobs });
	};

	/**
	 * Get one job data
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetOneJob: Handler = async (req, res) => {
		const { jobId } = req.params;

		const job = await this.jobBusiness.getOneJobData(jobId);

		return res.status(StatusCodes.OK).json({ success: true, results: job });
	};

	/**
	 * Update job data
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpUpdateJob: Handler = async (req, res) => {
		const { jobId } = req.params;

		const job = await this.jobBusiness.updateJobData(jobId, req.body);

		return res.status(StatusCodes.OK).json({ success: true, results: job });
	};
}
