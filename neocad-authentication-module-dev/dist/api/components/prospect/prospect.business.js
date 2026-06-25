"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProspectBusiness = void 0;
const helper_1 = require("../helper");
const prospect_repository_1 = require("./prospect.repository");
class ProspectBusiness extends helper_1.AbsComponentBusiness {
    prospectRepo = new prospect_repository_1.ProspectRepository();
    /**
     * logic for adding a new prospect
     *
     * @param data
     * @returns new created prospect data
     */
    async addProspect(data) {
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
    async getOneProspect(id) {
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
    async updateOneProspectData(id, data) {
        const prospect = await this.prospectRepo.readById(id)?.exec();
        if (prospect) {
            Object.assign(prospect, data);
            const updatedProspect = await prospect.save();
            return updatedProspect;
        }
    }
}
exports.ProspectBusiness = ProspectBusiness;
