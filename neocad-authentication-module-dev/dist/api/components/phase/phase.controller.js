"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhaseController = void 0;
const http_status_codes_1 = require("http-status-codes");
const phase_business_1 = require("./phase.business");
class PhaseController {
    phaseBusiness = new phase_business_1.PhaseBusiness();
    /**
     * Add a new phase
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddNewPhase = async (req, res) => {
        const phase = await this.phaseBusiness.addNewPhase(req.body);
        return res.status(http_status_codes_1.StatusCodes.CREATED).json({ success: true, results: phase });
    };
    /**
     * Get all phases
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetAllPhases = async (req, res) => {
        const phases = await this.phaseBusiness.getAllPhases();
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: phases });
    };
    /**
     * Get one phase
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetOnePhase = async (req, res) => {
        const { phaseId } = req.params;
        const phase = await this.phaseBusiness.getOnePhaseData(phaseId);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: phase });
    };
    /**
     * Update phase
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpUpdatePhase = async (req, res) => {
        const { phaseId } = req.params;
        const phase = await this.phaseBusiness.updatePhaseData(phaseId, req.body);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: phase });
    };
}
exports.PhaseController = PhaseController;
