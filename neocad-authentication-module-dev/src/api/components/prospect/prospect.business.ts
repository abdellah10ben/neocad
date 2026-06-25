import { AnyMongoAbility, ForbiddenError } from "@casl/ability";
import { Action } from "../../../config/ability";
import { AbsComponentBusiness } from "../helper";
import { ProspectRepository } from "./prospect.repository";

export class ProspectBusiness extends AbsComponentBusiness {
	private readonly prospectRepo: ProspectRepository = new ProspectRepository();

	/**
	 * logic for adding a new prospect
	 *
	 * @param data
	 * @returns new created prospect data
	 */
	async addProspect(data: any) {
		const newProspect = this.prospectRepo.createOne(data);
		await newProspect?.save();

		return newProspect;
	}

	/**
	 * logic for getting all prospects
	 *
	 * @returns all prospects
	 */
	async getAllProspects() {
		const prospects = await this.prospectRepo.readAll()?.lean().populate("access").exec();

		return prospects;
	}

	/**
	 * logic for getting one prospect data
	 *
	 * @param id
	 * @returns one prospect data
	 */
	async getOneProspect(id: string) {
		const prospect = await this.prospectRepo.readById(id)?.lean().populate("access").exec();

		return prospect;
	}

	/**
	 * logic for updating one prospect data
	 *
	 * @param id
	 * @param data
	 * @returns updated prospect data
	 */
	async updateOneProspectData(id: string, data: any) {
		const prospect = await this.prospectRepo.readById(id)?.exec();

		if (prospect) {
			Object.assign(prospect, data);
			const updatedProspect = await prospect.save();

			return updatedProspect;
		}
	}
}
