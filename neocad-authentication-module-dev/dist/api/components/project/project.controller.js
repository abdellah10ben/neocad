"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectController = void 0;
const http_status_codes_1 = require("http-status-codes");
const project_business_1 = require("./project.business");
class ProjectController {
    projectBusiness = new project_business_1.ProjectBusiness();
    /**
     * Add a new project
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddNewProject = async (req, res) => {
        const project = await this.projectBusiness.addNewProject(req.body);
        return res.status(http_status_codes_1.StatusCodes.CREATED).json({ success: true, results: project });
    };
    /**
     * Get all projects
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetProjectsList = async (req, res) => {
        const queryFilter = req.query;
        const projects = await this.projectBusiness.getAllProjects(queryFilter);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: projects });
    };
    /**
     * Get one project
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetOneProject = async (req, res) => {
        const { projectId } = req.params;
        const project = await this.projectBusiness.getOneProject(projectId);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: project });
    };
    /**
     * Update project data
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpUpdateProjectData = async (req, res) => {
        const { projectId } = req.params;
        const project = await this.projectBusiness.updateProjectData(projectId, req.body);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: project });
    };
    /**
     * Get all project roles
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetProjectRoles = async (req, res) => {
        const projectRoles = await this.projectBusiness.getProjectRoles();
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: projectRoles });
    };
    /**
     * Add a new project type
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddNewProjectType = async (req, res) => {
        const projectType = await this.projectBusiness.addNewProjectType(req.body);
        return res.status(http_status_codes_1.StatusCodes.CREATED).json({ success: true, results: projectType });
    };
    /**
     * Get all project types
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetProjectTypesList = async (req, res) => {
        const projectTypes = await this.projectBusiness.getAllProjectTypes();
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: projectTypes });
    };
    /**
     * Add a user to a project
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddUserToProject = async (req, res) => {
        const { projectId } = req.params;
        const { users } = req.body;
        const projectUsers = await this.projectBusiness.addUserToProject(projectId, users);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: projectUsers });
    };
    /**
     * Add a company to a project
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddCompanyToProject = async (req, res) => {
        const { projectId } = req.params;
        const { companies } = req.body;
        const projectCompanies = await this.projectBusiness.addCompanyToProject(projectId, companies);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: projectCompanies });
    };
    /**
     * Get all project participants base on ?type=users or ?type=companies
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetProjectParticipants = async (req, res) => {
        const { projectId } = req.params;
        const { type } = req.query;
        const projectParticipants = await this.projectBusiness.getProjectParticipants(projectId, type);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: projectParticipants });
    };
    /**
     * Add a new project zone
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddNewProjectZone = async (req, res) => {
        const { projectId } = req.params;
        const data = req.body;
        const projectZone = await this.projectBusiness.addNewProjectZone(projectId, data);
        return res.status(http_status_codes_1.StatusCodes.CREATED).json({ success: true, results: projectZone });
    };
    /**
     * Get all project zones
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetAllProjectZone = async (req, res) => {
        const { projectId } = req.params;
        const { level_id } = req.query;
        const projectZones = await this.projectBusiness.getProjectZones(projectId, level_id);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: projectZones });
    };
    /**
     * Add a new project level
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddNewProjectLevel = async (req, res) => {
        const { projectId } = req.params;
        const data = req.body;
        const projectLevel = await this.projectBusiness.addNewProjectLevel(projectId, data);
        return res.status(http_status_codes_1.StatusCodes.CREATED).json({ success: true, results: projectLevel });
    };
    /**
     * Get all project's levels
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetAllProjectLevel = async (req, res) => {
        const { projectId } = req.params;
        const projectLevels = await this.projectBusiness.getProjectLevels(projectId);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: projectLevels });
    };
    /**
     * Add a new project lot
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddNewProjectLot = async (req, res) => {
        const { projectId } = req.params;
        const data = req.body;
        const projectLot = await this.projectBusiness.addNewProjectLot(projectId, data);
        return res.status(http_status_codes_1.StatusCodes.CREATED).json({ success: true, results: projectLot });
    };
    /**
     * Get all project's lots
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetAllProjectLot = async (req, res) => {
        const { projectId } = req.params;
        const projectLots = await this.projectBusiness.getProjectLots(projectId);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: projectLots });
    };
    /**
     * Add a new project stockage zone
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddNewProjectStockageZone = async (req, res) => {
        const { projectId } = req.params;
        const data = req.body;
        const projectStockageZone = await this.projectBusiness.addNewProjectStockageZone(projectId, data);
        return res.status(http_status_codes_1.StatusCodes.CREATED).json({ success: true, results: projectStockageZone });
    };
    /**
     * Get all project's stockage zones
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetAllProjectStockageZone = async (req, res) => {
        const { projectId } = req.params;
        const projectStockageZones = await this.projectBusiness.getProjectStockageZones(projectId);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: projectStockageZones });
    };
}
exports.ProjectController = ProjectController;
