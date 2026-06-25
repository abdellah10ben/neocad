"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PriorityController = void 0;
const http_status_codes_1 = require("http-status-codes");
const auth_1 = require("../../../services/auth");
const priority_business_1 = require("./priority.business");
class PriorityController {
    authService = new auth_1.AuthService();
    priorityBusiness = new priority_business_1.PriorityBusiness();
    /**
     * Add a new priority
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddNewPriority = async (req, res) => {
        const priority = await this.priorityBusiness.addNewPriority(req.body);
        return res.status(http_status_codes_1.StatusCodes.CREATED).json({ success: true, results: priority });
    };
    /**
     * Get all priorities
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetAllPriorities = async (req, res) => {
        const priorities = await this.priorityBusiness.getAllPriorities();
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: priorities });
    };
}
exports.PriorityController = PriorityController;
