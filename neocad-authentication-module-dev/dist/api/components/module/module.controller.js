"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModuleController = void 0;
const http_status_codes_1 = require("http-status-codes");
const module_business_1 = require("./module.business");
class ModuleController {
    moduleBusiness = new module_business_1.ModuleBusiness();
    /**
     * Add a new module
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddNewModule = async (req, res) => {
        const module = await this.moduleBusiness.addNewModule(req.body);
        return res.status(http_status_codes_1.StatusCodes.CREATED).json({ success: true, results: module });
    };
    /**
     * Get all modules
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetModulesList = async (req, res) => {
        const modules = await this.moduleBusiness.getAllModules();
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: modules });
    };
}
exports.ModuleController = ModuleController;
