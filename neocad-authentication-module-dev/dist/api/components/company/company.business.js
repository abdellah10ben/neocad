"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompanyBusiness = void 0;
const http_status_codes_1 = require("http-status-codes");
const customAPIError_1 = __importDefault(require("../../../errors/customAPIError"));
const company_repository_1 = require("../company/company.repository");
const helper_1 = require("../helper");
const mission_repository_1 = require("../mission/mission.repository");
const project_repository_1 = require("../project/project.repository");
const task_repository_1 = require("../task/task.repository");
const user_repository_1 = require("../user/user.repository");
const company_type_repository_1 = require("./company-type/company-type.repository");
class CompanyBusiness extends helper_1.AbsComponentBusiness {
    companyRepo = new company_repository_1.CompanyRepository();
    companyTypeRepo = new company_type_repository_1.CompanyTypeRepository();
    userRepo = new user_repository_1.UserRepository();
    projectRepo = new project_repository_1.ProjectRepository();
    missionRepo = new mission_repository_1.MissionRepository();
    taskRepo = new task_repository_1.TaskRepository();
    /**
     * logic for adding a new company
     *
     * @param data
     * @returns new created company
     */
    async addCompany(data) {
        const newCompany = this.companyRepo.createOne(data);
        await newCompany?.save();
        return newCompany;
    }
    /**
     * logic for generate companies from csv file
     *
     * @param companies
     * @returns new created companies
     */
    async uploadCompanies(companies) {
        try {
            const result = await this.companyRepo.repo.insertMany(companies);
            return result;
        }
        catch (err) {
            throw new customAPIError_1.default("Error while uploading companies", http_status_codes_1.StatusCodes.BAD_REQUEST);
        }
    }
    /**
     * logic for getting all companies
     *
     * @returns all companies
     */
    async getAllCompanies() {
        const companies = await this.companyRepo
            .readAll()
            ?.lean()
            .populate("company_type access administrator parent_company")
            .exec();
        return companies;
    }
    /**
     * logic for getting one company data by id
     *
     * @param id
     * @returns company data
     */
    async getOneCompany(id) {
        const company = await this.companyRepo
            .readById(id)
            ?.lean()
            .populate("company_type access administrator parent_company")
            .exec();
        return company;
    }
    /**
     * logic for updating company data
     *
     * @param id
     * @param data
     * @returns updated company data
     */
    async updateCompanyData(id, data) {
        const company = await this.companyRepo.readById(id)?.exec();
        if (company) {
            Object.assign(company, data);
            const updatedCompany = await company.save();
            return updatedCompany;
        }
    }
    /**
     * logic for updating company's type
     *
     * @param id
     * @param company_type
     * @returns updated company data
     */
    async updateTypeOfCompany(id, company_type) {
        const company = await this.companyRepo.readById(id)?.exec();
        if (company) {
            company.company_type = company_type;
            const updatedCompany = await company.save();
            return updatedCompany;
        }
    }
    /**
     * logic for updating company's administrator
     *
     * @param id
     * @param administrator
     * @returns updated company data
     */
    async updateAdministratorOfCompany(id, administrator) {
        const company = await this.companyRepo.readById(id)?.exec();
        if (company) {
            company.administrator = administrator;
            const updatedCompany = await company.save();
            return updatedCompany;
        }
    }
    /**
     * logic for updating company's access
     *
     * @param id
     * @param access
     * @returns updated company data
     */
    async updateAccessOfCompany(id, access) {
        const company = await this.companyRepo.readById(id)?.exec();
        if (company) {
            // check if module already exists in company's access array
            const alreadyIn = company.access.some((m) => m.toString() === access);
            if (alreadyIn) {
                throw new customAPIError_1.default("Module already in company's access", http_status_codes_1.StatusCodes.BAD_REQUEST);
            }
            else {
                company.access.push(access);
            }
            const updatedCompany = await company.save();
            return updatedCompany;
        }
    }
    /**
     * logic for updating company's status
     *
     * @param id
     * @param status
     * @returns updated company data
     */
    async updateStatusOfCompany(id, status) {
        const company = await this.companyRepo.readById(id)?.exec();
        if (company) {
            company.status = status;
            const updatedCompany = await company.save();
            return updatedCompany;
        }
    }
    /**
     * logic for updating company's parent company
     *
     * @param id
     * @param parent_company
     * @returns updated company data
     */
    async updateParentCompanyOfCompany(id, parent_company) {
        const company = await this.companyRepo.readById(id)?.exec();
        if (company) {
            company.parent_company = parent_company;
            const updatedCompany = await company.save();
            return updatedCompany;
        }
    }
    /**
     * logic for adding a new company type
     *
     * @param data
     * @returns new created company type
     */
    async addCompanyType(data) {
        const newCompanyType = this.companyTypeRepo.createOne(data);
        await newCompanyType?.save();
        return newCompanyType;
    }
    /**
     * logic for getting all company types
     *
     * @returns all company types
     */
    async getAllCompanyTypes() {
        const companyTypes = await this.companyTypeRepo.readAll()?.lean().exec();
        return companyTypes;
    }
    /**
     * logic for getting company's users
     *
     * @param companyId
     * @returns company's users
     */
    async getCompanyUsers(companyId) {
        const users = await this.userRepo.readAll({ company: companyId })?.exec();
        return users;
    }
    /**
     * logic for getting company's projects
     *
     * @param companyId
     * @returns company's projects
     */
    async getCompanyProjects(companyId) {
        const projects = await this.projectRepo
            .readAll({ participant_companies: { $in: [companyId] } })
            ?.lean()
            .exec();
        return projects;
    }
    /**
     * logic for getting company's missions
     *
     * @param companyId
     * @returns company's missions
     */
    async getCompanyMissions(companyId) {
        const missions = await this.missionRepo
            .readAll({
            assigned_to_companies: { $in: [companyId] },
        })
            ?.lean()
            .exec();
        return missions;
    }
    /**
     * logic for getting company's tasks
     *
     * @param companyId
     * @returns company's tasks
     */
    async getCompanyTasks(companyId) {
        const tasks = await this.taskRepo
            .readAll({ assigned_to_companies: { $in: [companyId] } })
            ?.lean()
            .exec();
        return tasks;
    }
}
exports.CompanyBusiness = CompanyBusiness;
