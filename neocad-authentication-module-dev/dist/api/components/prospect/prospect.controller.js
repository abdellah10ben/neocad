"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProspectController = void 0;
const http_status_codes_1 = require("http-status-codes");
const prospect_business_1 = require("./prospect.business");
class ProspectController {
    prospectBusiness = new prospect_business_1.ProspectBusiness();
    /**
     * Add a new prospect
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddNewProspect = async (req, res) => {
        const prospect = await this.prospectBusiness.addProspect(req.body);
        return res.status(http_status_codes_1.StatusCodes.CREATED).json({ success: true, results: prospect });
    };
    /**
     * Get all prospects
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetProspectsList = async (req, res) => {
        const prospects = await this.prospectBusiness.getAllProspects();
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: prospects });
    };
    /**
     * Get one prospect data by id
     *
     * @param req
     * @param res
     * @return HTTP response
     */
    httpGetOneProspectData = async (req, res) => {
        const { prospectId } = req.params;
        const prospect = await this.prospectBusiness.getOneProspect(prospectId);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: prospect });
    };
    /**
     * Update prospect data
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpUpdateOneProspectData = async (req, res) => {
        const { prospectId } = req.params;
        const prospect = await this.prospectBusiness.updateOneProspectData(prospectId, req.body);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: prospect });
    };
}
exports.ProspectController = ProspectController;
