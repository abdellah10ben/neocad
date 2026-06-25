"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhaseBusiness = void 0;
const helper_1 = require("../helper");
const phase_repository_1 = require("./phase.repository");
class PhaseBusiness extends helper_1.AbsComponentBusiness {
    phaseRepo = new phase_repository_1.PhaseRepository();
    /**
     * logic for adding a new phase
     *
     * @param data
     * @returns new created phase
     */
    async addNewPhase(data) {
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
    async getOnePhaseData(id) {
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
    async updatePhaseData(id, data) {
        const phase = await this.phaseRepo.readById(id)?.exec();
        if (phase) {
            Object.assign(phase, data);
            const updatedPhase = await phase.save();
            return updatedPhase;
        }
    }
}
exports.PhaseBusiness = PhaseBusiness;
