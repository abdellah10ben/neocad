"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PriorityBusiness = void 0;
const priority_repository_1 = require("./priority.repository");
class PriorityBusiness {
    priorityRepo = new priority_repository_1.PriorityRepository();
    constructor() { }
    /**
     * logic for adding a new priority
     *
     * @param data
     * @returns new created priority
     */
    async addNewPriority(data) {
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
exports.PriorityBusiness = PriorityBusiness;
