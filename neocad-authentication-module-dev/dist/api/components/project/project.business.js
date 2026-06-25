"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectBusiness = void 0;
const http_status_codes_1 = require("http-status-codes");
const customAPIError_1 = __importDefault(require("../../../errors/customAPIError"));
const helper_1 = require("../helper");
const level_repository_1 = require("../level/level.repository");
const project_role_repository_1 = require("../project-role/project-role.repository");
const stockage_zone_repository_1 = require("../stockage-zone/stockage-zone.repository");
const zone_repository_1 = require("../zone/zone.repository");
const project_type_repository_1 = require("./project-type/project-type.repository");
const project_repository_1 = require("./project.repository");
const lot_repository_1 = require("../lot/lot.repository");
class ProjectBusiness extends helper_1.AbsComponentBusiness {
    projectRepo = new project_repository_1.ProjectRepository();
    projectRoleRepo = new project_role_repository_1.ProjectRoleRepository();
    projectTypeRepo = new project_type_repository_1.ProjectTypeRepository();
    zoneRepo = new zone_repository_1.ZoneRepository();
    levelRepo = new level_repository_1.LevelRepository();
    lotRepo = new lot_repository_1.LotRepository();
    stockageZoneRepo = new stockage_zone_repository_1.StockageZoneRepository();
    /**
     * logic for adding a new project
     *
     * @param data
     * @returns new created project
     */
    async addNewProject(data) {
        const newProject = this.projectRepo.createOne(data);
        await newProject?.save();
        return newProject;
    }
    /**
     * logic for getting all projects
     *
     * @returns all projects
     */
    async getAllProjects(queryFilter) {
        const projects = await this.projectRepo.readAll(queryFilter)?.exec();
        return projects;
    }
    /**
     * logic for getting a project by id
     *
     * @param id
     * @returns project
     */
    async getOneProject(id) {
        const project = await this.projectRepo.readById(id)?.exec();
        return project;
    }
    /**
     * logic for updating a project
     *
     * @param id
     * @param data
     * @returns updated project
     */
    async updateProjectData(id, data) {
        const project = await this.projectRepo.readById(id)?.exec();
        if (project) {
            Object.assign(project, data);
            const updatedProject = await project.save();
            return updatedProject;
        }
    }
    /**
     * logic for getting all project roles
     *
     * @returns all project roles
     */
    async getProjectRoles() {
        const projectRoles = await this.projectRoleRepo.readAll()?.exec();
        return projectRoles;
    }
    /**
     * logic for adding a new project type
     *
     * @param data
     * @returns new created project type
     */
    async addNewProjectType(data) {
        const newProjectType = this.projectTypeRepo.createOne(data);
        await newProjectType?.save();
        return newProjectType;
    }
    /**
     * logic for getting all project types
     *
     * @returns all project types
     */
    async getAllProjectTypes() {
        const projectTypes = await this.projectTypeRepo.readAll()?.exec();
        return projectTypes;
    }
    /**
     * logic for adding an user to a project
     *
     * @param projectId
     * @param users
     * @returns all users in project
     */
    async addUserToProject(projectId, users) {
        const project = await this.projectRepo.readById(projectId)?.exec();
        if (project) {
            // check if user is already in the project
            const alreadyInProject = project.participant_users.filter((projectUser) => {
                return users.filter((user) => projectUser._id.toString() === user.toString()).length > 0;
            });
            if (alreadyInProject.length > 0) {
                const usersIn = alreadyInProject.map((user) => user._id).join(", ");
                throw new customAPIError_1.default(`Users: ${usersIn} are already in this project`, http_status_codes_1.StatusCodes.BAD_REQUEST);
            }
            // add user to project
            const newArrOfUsers = [...project.participant_users, ...users];
            project.participant_users = newArrOfUsers;
            await project.save();
        }
        return project?.participant_users;
    }
    /**
     * logic for adding an company to a project
     *
     * @param projectId
     * @param companies
     * @returns all companies in project
     */
    async addCompanyToProject(projectId, companies) {
        const project = await this.projectRepo.readById(projectId)?.exec();
        if (project) {
            // check if participant is already in the project
            const alreadyInProject = project.participant_companies.filter((projectCompany) => {
                return companies.filter((company) => projectCompany._id.toString() === company.toString()).length > 0;
            });
            if (alreadyInProject.length > 0) {
                const companiesIn = alreadyInProject.map((company) => company._id).join(", ");
                throw new customAPIError_1.default(`Companies: ${companiesIn} are already in this project`, http_status_codes_1.StatusCodes.BAD_REQUEST);
            }
            // add participant to project
            const newArrOfCompanies = [...project.participant_companies, ...companies];
            project.participant_companies = newArrOfCompanies;
            await project.save();
        }
        return project?.participant_companies;
    }
    /**
     * logic for getting project's participants
     *
     * @param projectId
     * @param type
     * @returns project participants by type
     */
    async getProjectParticipants(projectId, type) {
        const project = await this.projectRepo.readById(projectId)?.exec();
        if (project) {
            if (type === "users") {
                return project.participant_users;
            }
            else if (type === "companies") {
                return project.participant_companies;
            }
            else {
                return {
                    users: project.participant_users,
                    companies: project.participant_companies,
                };
            }
        }
    }
    /**
     * logic for adding a new zone to a project
     *
     * @param projectId
     * @param data
     * @returns new created zone
     */
    async addNewProjectZone(projectId, data) {
        const newZone = this.zoneRepo.createOne({ ...data, project_id: projectId });
        await newZone?.save();
        return newZone;
    }
    /**
     * logic for getting project's zones
     *
     * @param projectId
     * @param level_id
     * @returns project's zones
     */
    async getProjectZones(projectId, level_id) {
        //const project = await this.projectRepo.readById(projectId)?.select("zones").lean().populate("zones").exec();
        const projectZones = await this.zoneRepo.readAll({ level: level_id })?.lean().exec();
        return projectZones;
    }
    /**
     * logic for adding a new level to a project
     *
     * @param projectId
     * @param data
     * @returns new created level
     */
    async addNewProjectLevel(projectId, data) {
        const level = await this.levelRepo.createOne({ ...data, project_id: projectId })?.save();
        return level;
    }
    /**
     * logic for getting project's levels
     *
     * @param projectId
     * @returns project's levels
     */
    async getProjectLevels(projectId) {
        //const levels = await this.levelRepo.readAll({ project_id: projectId })?.exec();
        const levels = await this.levelRepo.readAll()?.exec();
        return levels;
    }
    /**
     * logic for adding new project lot
     *
     * @param projectId
     * @param data
     * @returns new created lot
     */
    async addNewProjectLot(projectId, data) {
        const lot = await this.lotRepo.createOne({ ...data, project_id: projectId })?.save();
        return lot;
    }
    /**
     * logic for getting project's lots
     *
     * @param projectId
     * @returns project's lots
     */
    async getProjectLots(projectId) {
        const lots = await this.lotRepo.readAll({ project_id: projectId })?.exec();
        return lots;
    }
    /**
     * logic for adding a new stockage zone to a project
     *
     * @param projectId
     * @param data
     * @returns new created stockage zone
     */
    async addNewProjectStockageZone(projectId, data) {
        const stockageZone = await this.stockageZoneRepo.createOne({ ...data, project_id: projectId })?.save();
        return stockageZone;
    }
    /**
     * logic for getting project's stockage zones
     *
     * @param projectId
     * @returns project's stockage zones
     */
    async getProjectStockageZones(projectId) {
        const stockageZones = await this.stockageZoneRepo.readAll({ project_id: projectId })?.exec();
        return stockageZones;
    }
}
exports.ProjectBusiness = ProjectBusiness;
