import { PriorityRepository } from "./priority.repository";

export class PriorityBusiness {
	private readonly priorityRepo: PriorityRepository = new PriorityRepository();

	constructor() {}

	/**
	 * logic for adding a new priority
	 *
	 * @param data
	 * @returns new created priority
	 */
	async addNewPriority(data: any) {
		const newPriority = this.priorityRepo.createOne(data);
		await newPriority?.save();

		return newPriority;
	}

	/**
	 * logic for getting all priorities
	 *
	 * @returns all priorities
	 */
	async getAllPriorities() {
		const priorities = await this.priorityRepo.readAll()?.lean().exec();

		return priorities;
	}
}
