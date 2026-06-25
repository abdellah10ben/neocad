"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StatusController = void 0;
const http_status_codes_1 = require("http-status-codes");
const auth_1 = require("../../../services/auth");
const status_business_1 = require("./status.business");
class StatusController {
    authService = new auth_1.AuthService();
    statusBusiness = new status_business_1.StatusBusiness();
    httpAddNewStatus = async (req, res) => {
        const status = await this.statusBusiness.addNewStatus(req.body);
        return res.status(http_status_codes_1.StatusCodes.CREATED).json({ success: true, results: status });
    };
    httpGetAllStatus = async (req, res) => {
        const { type } = req.query;
        const statuses = await this.statusBusiness.getAllStatus(type);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: statuses });
    };
}
exports.StatusController = StatusController;
