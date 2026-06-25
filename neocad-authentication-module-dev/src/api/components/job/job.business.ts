import { AbsComponentBusiness } from "../helper";
import { JobRepository } from "./job.repository";

export class JobBusiness extends AbsComponentBusiness {
	private readonly jobRepo: JobRepository = new JobRepository();

	/**
	 * logic for adding a new job
	 *
	 * @param data
	 * @returns new created job
	 */
	async addNewJob(data: any) {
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
	async getOneJobData(id: string) {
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
	async updateJobData(id: string, data: any) {
		const job = await this.jobRepo.readById(id)?.exec();

		if (job) {
			Object.assign(job, data);
			const updatedJob = await job.save();

			return updatedJob;
		}
	}
}
