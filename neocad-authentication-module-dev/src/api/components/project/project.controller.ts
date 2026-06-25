import { Handler } from "express";
import { StatusCodes } from "http-status-codes";

import { ProjectBusiness } from "./project.business";

export class ProjectController {
	private readonly projectBusiness: ProjectBusiness = new ProjectBusiness();

	/**
	 * Add a new project
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpAddNewProject: Handler = async (req, res) => {
		const project = await this.projectBusiness.addNewProject(req.body);

		return res.status(StatusCodes.CREATED).json({ success: true, results: project });
	};

	/**
	 * Get all projects
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetProjectsList: Handler = async (req, res) => {
		const queryFilter = req.query;
		const projects = await this.projectBusiness.getAllProjects(queryFilter);

		return res.status(StatusCodes.OK).json({ success: true, results: projects });
	};

	/**
	 * Get one project
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetOneProject: Handler = async (req, res) => {
		const { projectId } = req.params;

		const project = await this.projectBusiness.getOneProject(projectId);

		return res.status(StatusCodes.OK).json({ success: true, results: project });
	};

	/**
	 * Update project data
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpUpdateProjectData: Handler = async (req, res) => {
		const { projectId } = req.params;

		const project = await this.projectBusiness.updateProjectData(projectId, req.body);

		return res.status(StatusCodes.OK).json({ success: true, results: project });
	};

	/**
	 * Get all project roles
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetProjectRoles: Handler = async (req, res) => {
		const projectRoles = await this.projectBusiness.getProjectRoles();

		return res.status(StatusCodes.OK).json({ success: true, results: projectRoles });
	};

	/**
	 * Add a new project type
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpAddNewProjectType: Handler = async (req, res) => {
		const projectType = await this.projectBusiness.addNewProjectType(req.body);

		return res.status(StatusCodes.CREATED).json({ success: true, results: projectType });
	};

	/**
	 * Get all project types
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetProjectTypesList: Handler = async (req, res) => {
		const projectTypes = await this.projectBusiness.getAllProjectTypes();

		return res.status(StatusCodes.OK).json({ success: true, results: projectTypes });
	};

	/**
	 * Add a user to a project
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpAddUserToProject: Handler = async (req, res) => {
		const { projectId } = req.params;
		const { users } = req.body;

		const projectUsers = await this.projectBusiness.addUserToProject(projectId, users);

		return res.status(StatusCodes.OK).json({ success: true, results: projectUsers });
	};

	/**
	 * Add a company to a project
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpAddCompanyToProject: Handler = async (req, res) => {
		const { projectId } = req.params;
		const { companies } = req.body;

		const projectCompanies = await this.projectBusiness.addCompanyToProject(projectId, companies);

		return res.status(StatusCodes.OK).json({ success: true, results: projectCompanies });
	};

	/**
	 * Get all project participants base on ?type=users or ?type=companies
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetProjectParticipants: Handler = async (req, res) => {
		const { projectId } = req.params;
		const { type } = req.query;

		const projectParticipants = await this.projectBusiness.getProjectParticipants(projectId, type);

		return res.status(StatusCodes.OK).json({ success: true, results: projectParticipants });
	};

	/**
	 * Add a new project zone
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpAddNewProjectZone: Handler = async (req, res) => {
		const { projectId } = req.params;
		const data = req.body;

		const projectZone = await this.projectBusiness.addNewProjectZone(projectId, data);

		return res.status(StatusCodes.CREATED).json({ success: true, results: projectZone });
	};

	/**
	 * Get all project zones
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetAllProjectZone: Handler = async (req, res) => {
		const { projectId } = req.params;
		const { level_id } = req.query;

		const projectZones = await this.projectBusiness.getProjectZones(projectId, level_id);

		return res.status(StatusCodes.OK).json({ success: true, results: projectZones });
	};

	/**
	 * Add a new project level
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpAddNewProjectLevel: Handler = async (req, res) => {
		const { projectId } = req.params;
		const data = req.body;

		const projectLevel = await this.projectBusiness.addNewProjectLevel(projectId, data);

		return res.status(StatusCodes.CREATED).json({ success: true, results: projectLevel });
	};

	/**
	 * Get all project's levels
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetAllProjectLevel: Handler = async (req, res) => {
		const { projectId } = req.params;

		const projectLevels = await this.projectBusiness.getProjectLevels(projectId);

		return res.status(StatusCodes.OK).json({ success: true, results: projectLevels });
	};

	/**
	 * Add a new project lot
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpAddNewProjectLot: Handler = async (req, res) => {
		const { projectId } = req.params;
		const data = req.body;

		const projectLot = await this.projectBusiness.addNewProjectLot(projectId, data);

		return res.status(StatusCodes.CREATED).json({ success: true, results: projectLot });
	};

	/**
	 * Get all project's lots
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetAllProjectLot: Handler = async (req, res) => {
		const { projectId } = req.params;

		const projectLots = await this.projectBusiness.getProjectLots(projectId);

		return res.status(StatusCodes.OK).json({ success: true, results: projectLots });
	};

	/**
	 * Add a new project stockage zone
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpAddNewProjectStockageZone: Handler = async (req, res) => {
		const { projectId } = req.params;
		const data = req.body;

		const projectStockageZone = await this.projectBusiness.addNewProjectStockageZone(projectId, data);

		return res.status(StatusCodes.CREATED).json({ success: true, results: projectStockageZone });
	};

	/**
	 * Get all project's stockage zones
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetAllProjectStockageZone: Handler = async (req, res) => {
		const { projectId } = req.params;

		const projectStockageZones = await this.projectBusiness.getProjectStockageZones(projectId);

		return res.status(StatusCodes.OK).json({ success: true, results: projectStockageZones });
	};
}
