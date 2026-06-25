"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobBusiness = void 0;
const helper_1 = require("../helper");
const job_repository_1 = require("./job.repository");
class JobBusiness extends helper_1.AbsComponentBusiness {
    jobRepo = new job_repository_1.JobRepository();
    /**
     * logic for adding a new job
     *
     * @param data
     * @returns new created job
     */
    async addNewJob(data) {
        const newJob = this.jobRepo.createOne(data);
        await newJob?.save();
        return newJob;
    }
    /**
     * logic for getting all jobs
     *
     * @returns all jobs
     */
    async getAllJobs() {
        const jobs = await this.jobRepo.readAll()?.lean().exec();
        return jobs;
    }
    /**
     * logic for getting one job data
     *
     * @param id
     * @returns job data
     */
    async getOneJobData(id) {
        const job = await this.jobRepo.readById(id)?.lean().exec();
        return job;
    }
    /**
     * logic for updating job data
     *
     * @param id
     * @param data
     * @returns updated job data
     */
    async updateJobData(id, data) {
        const job = await this.jobRepo.readById(id)?.exec();
        if (job) {
            Object.assign(job, data);
            const updatedJob = await job.save();
            return updatedJob;
        }
    }
}
exports.JobBusiness = JobBusiness;
