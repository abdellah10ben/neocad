"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MissionBusiness = void 0;
const http_status_codes_1 = require("http-status-codes");
const customAPIError_1 = __importDefault(require("../../../errors/customAPIError"));
const helper_1 = require("../helper");
const mission_category_repository_1 = require("./mission-category/mission-category.repository");
const mission_repository_1 = require("./mission.repository");
class MissionBusiness extends helper_1.AbsComponentBusiness {
    missionRepo = new mission_repository_1.MissionRepository();
    missionCategoryRepo = new mission_category_repository_1.MissionCategoryRepository();
    /**
     * logic for adding a new mission
     *
     * @param data
     * @returns new created mission
     */
    async addNewMission(data) {
        const newMission = this.missionRepo.createOne(data);
        await newMission?.save();
        return newMission;
    }
    /**
     * logic for getting all missions of a project
     *
     * @returns all missions of a project
     */
    async getAllMissions(queryFilter) {
        if (Object.keys(queryFilter).length === 0 && !queryFilter.project_id) {
            throw new customAPIError_1.default("It's not possible to get all missions. You must provide a project_id query filter to get missions's of a project", http_status_codes_1.StatusCodes.BAD_REQUEST);
        }
        const missions = await this.missionRepo.readAll(queryFilter)?.exec();
        return missions;
    }
    /**
     * logic for getting a mission by id
     *
     * @param id
     * @returns mission
     */
    async getOneMission(id) {
        const mission = await this.missionRepo.readById(id)?.exec();
        return mission;
    }
    /**
     * logic for updating a mission
     *
     * @param id
     * @param data
     * @returns updated mission
     */
    async updateMissionData(id, data) {
        const mission = await this.missionRepo.readById(id)?.exec();
        if (mission) {
            Object.assign(mission, data);
            const updatedMission = await mission.save();
            return updatedMission;
        }
    }
    /**
     * logic for adding a new mission category
     *
     * @param data
     * @returns new created mission category
     */
    async addNewMissionCategory(data) {
        const missionCategory = this.missionCategoryRepo.createOne(data);
        await missionCategory?.save();
        return missionCategory;
    }
    /**
     * logic for getting all mission categories
     *
     * @returns all mission categories
     */
    async getAllMissionCategories(queryFilter) {
        if (Object.keys(queryFilter).length === 0) {
            throw new customAPIError_1.default("It's not possible to get all mission categories. You must provide a project_id query filter to get mission categories's of a project", http_status_codes_1.StatusCodes.BAD_REQUEST);
        }
        const missionCategories = await this.missionCategoryRepo.readAll(queryFilter)?.exec();
        return missionCategories;
    }
    /**
     * logic for adding an user to a mission
     *
     * @param missionId
     * @param user
     * @returns mission
     */
    async addUserToMission(missionId, users) {
        const mission = await this.missionRepo.readById(missionId)?.exec();
        if (mission) {
            // check if user is already in the mission
            const alreadyInMission = mission.assigned_to_users.filter((missionUser) => {
                return users.filter((user) => missionUser._id.toString() === user.toString()).length > 0;
            });
            if (alreadyInMission.length > 0) {
                const usersIn = alreadyInMission.map((user) => user._id).join(", ");
                throw new customAPIError_1.default(`Users: ${usersIn} are already in this mission`, http_status_codes_1.StatusCodes.BAD_REQUEST);
            }
            // add user to mission
            const newArrOfUsers = [...mission.assigned_to_users, ...users];
            mission.assigned_to_users = newArrOfUsers;
            await mission.save();
        }
        return mission;
    }
    /**
     * logic for adding an company to a mission
     *
     * @param missionId
     * @param companies
     * @returns mission
     */
    async addCompanyToMission(missionId, companies) {
        const mission = await this.missionRepo.readById(missionId)?.exec();
        console.log(companies);
        if (mission) {
            // check if company is already in the mission
            const alreadyInMission = mission.assigned_to_companies?.filter((missionCompany) => {
                return companies.filter((company) => missionCompany._id.toString() === company.toString()).length > 0;
            });
            if (alreadyInMission.length > 0) {
                const companiesIn = alreadyInMission.map((company) => company._id).join(", ");
                throw new customAPIError_1.default(`Companies: ${companiesIn} are already in this mission`, http_status_codes_1.StatusCodes.BAD_REQUEST);
            }
            // add company to mission
            const newArrOfCompanies = [...mission.assigned_to_companies, ...companies];
            mission.assigned_to_companies = newArrOfCompanies;
            await mission.save();
        }
        return mission;
    }
    /**
     * logic for getting mission's participants
     *
     * @param missionId
     * @param type
     * @returns mission participants by type
     */
    async getMissionParticipants(missionId, type) {
        const mission = await this.missionRepo.readById(missionId)?.exec();
        if (mission) {
            if (type === "users") {
                return mission.assigned_to_users;
            }
            else if (type === "companies") {
                return mission.assigned_to_companies;
            }
            else {
                return {
                    users: mission.assigned_to_users,
                    companies: mission.assigned_to_companies,
                };
            }
        }
    }
}
exports.MissionBusiness = MissionBusiness;
