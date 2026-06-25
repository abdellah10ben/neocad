"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StatusBusiness = void 0;
const status_repository_1 = require("./status.repository");
class StatusBusiness {
    statusRepo = new status_repository_1.StatusRepository();
    constructor() { }
    /**
     * logic for adding a new status
     *
     * @param data
     * @returns new created status
     */
    async addNewStatus(data) {
        const newStatus = this.statusRepo.createOne(data);
        await newStatus?.save();
        return newStatus;
    }
    /**
     * logic for getting all status
     *
     * @returns all status
     */
    async getAllStatus(type) {
        const query = (type && { type }) || {};
        const status = await this.statusRepo.readAll(query)?.lean().exec();
        return status;
    }
}
exports.StatusBusiness = StatusBusiness;
