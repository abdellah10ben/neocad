import { ModuleRepository } from "./module.repository";

export class ModuleBusiness {
	private readonly moduleRepo: ModuleRepository = new ModuleRepository();

	constructor() {}

	/**
	 * logic for adding a new module
	 *
	 * @param data
	 * @returns new created module
	 */
	async addNewModule(data: any) {
		const newModule = this.moduleRepo.createOne(data);
		await newModule?.save();

		return newModule;
	}

	/**
	 * logic for getting all modules
	 *
	 * @returns all modules
	 */
	async getAllModules() {
		const modules = await this.moduleRepo.readAll()?.lean().exec();

		return modules;
	}
}
