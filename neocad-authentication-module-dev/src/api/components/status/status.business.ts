import { StatusRepository } from "./status.repository";

export class StatusBusiness {
	private readonly statusRepo: StatusRepository = new StatusRepository();

	constructor() {}

	/**
	 * logic for adding a new status
	 *
	 * @param data
	 * @returns new created status
	 */
	async addNewStatus(data: any) {
		const newStatus = this.statusRepo.createOne(data);
		await newStatus?.save();

		return newStatus;
	}

	/**
	 * logic for getting all status
	 *
	 * @returns all status
	 */
	async getAllStatus(type: string) {
		const query = (type && { type }) || {};
		const status = await this.statusRepo.readAll(query)?.lean().exec();

		return status;
	}
}
