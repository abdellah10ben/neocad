"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobController = void 0;
const http_status_codes_1 = require("http-status-codes");
const auth_1 = require("../../../services/auth");
const job_business_1 = require("./job.business");
class JobController {
    authService = new auth_1.AuthService();
    jobBusiness = new job_business_1.JobBusiness();
    /**
     * Add a new job
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddNewJob = async (req, res) => {
        const job = await this.jobBusiness.addNewJob(req.body);
        return res.status(http_status_codes_1.StatusCodes.CREATED).json({ success: true, results: job });
    };
    /**
     * Get all jobs
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetAllJobs = async (req, res) => {
        const jobs = await this.jobBusiness.getAllJobs();
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: jobs });
    };
    /**
     * Get one job data
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetOneJob = async (req, res) => {
        const { jobId } = req.params;
        const job = await this.jobBusiness.getOneJobData(jobId);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: job });
    };
    /**
     * Update job data
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpUpdateJob = async (req, res) => {
        const { jobId } = req.params;
        const job = await this.jobBusiness.updateJobData(jobId, req.body);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: job });
    };
}
exports.JobController = JobController;
