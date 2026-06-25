"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModuleBusiness = void 0;
const module_repository_1 = require("./module.repository");
class ModuleBusiness {
    moduleRepo = new module_repository_1.ModuleRepository();
    constructor() { }
    /**
     * logic for adding a new module
     *
     * @param data
     * @returns new created module
     */
    async addNewModule(data) {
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
exports.ModuleBusiness = ModuleBusiness;
