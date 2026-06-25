import { AbsComponentBusiness } from "../helper";
import { PhaseRepository } from "./phase.repository";

export class PhaseBusiness extends AbsComponentBusiness {
	private readonly phaseRepo: PhaseRepository = new PhaseRepository();

	/**
	 * logic for adding a new phase
	 *
	 * @param data
	 * @returns new created phase
	 */
	async addNewPhase(data: any) {
		const newPhase = this.phaseRepo.createOne(data);
		await newPhase?.save();

		return newPhase;
	}

	/**
	 * logic for getting all phases
	 *
	 * @returns all phases
	 */
	async getAllPhases() {
		const phases = await this.phaseRepo.readAll()?.lean().exec();

		return phases;
	}

	/**
	 * logic for getting one phase data
	 *
	 * @param id
	 * @returns phase data
	 */
	async getOnePhaseData(id: string) {
		const phase = await this.phaseRepo.readById(id)?.lean().exec();

		return phase;
	}

	/**
	 * logic for updating phase data
	 *
	 * @param id
	 * @param data
	 * @returns updated phase data
	 */
	async updatePhaseData(id: string, data: any) {
		const phase = await this.phaseRepo.readById(id)?.exec();

		if (phase) {
			Object.assign(phase, data);
			const updatedPhase = await phase.save();

			return updatedPhase;
		}
	}
}
