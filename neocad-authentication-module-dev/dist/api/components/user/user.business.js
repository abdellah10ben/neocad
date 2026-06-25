"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserBusiness = void 0;
const lodash_1 = __importDefault(require("lodash"));
const http_status_codes_1 = require("http-status-codes");
const customAPIError_1 = __importDefault(require("../../../errors/customAPIError"));
const mission_repository_1 = require("../mission/mission.repository");
const project_repository_1 = require("../project/project.repository");
const role_repository_1 = require("../role/role.repository");
const task_repository_1 = require("../task/task.repository");
const user_repository_1 = require("./user.repository");
const helper_1 = require("../helper");
const ability_1 = require("../../../config/ability");
const validatePassword_1 = __importDefault(require("../../../validation/validatePassword"));
const utility_1 = require("../../../services/utility");
class UserBusiness extends helper_1.AbsComponentBusiness {
    userRepo = new user_repository_1.UserRepository();
    roleRepo = new role_repository_1.RoleRepository();
    projectRepo = new project_repository_1.ProjectRepository();
    missionRepo = new mission_repository_1.MissionRepository();
    taskRepo = new task_repository_1.TaskRepository();
    /**
     * logic for adding a new user
     *
     * @param data
     * @returns new created user
     */
    async addUser(data) {
        this.hasPermission(ability_1.Action.Create, ability_1.Subjects.User);
        // validate password
        (0, validatePassword_1.default)(data.password);
        const newUser = this.userRepo.createOne(data);
        await newUser?.save();
        const dataToReturn = lodash_1.default.pick(newUser, [
            "_id",
            "firstname",
            "lastname",
            "email",
            "company",
            "job",
            "status",
            "access",
            "createdAt",
            "role",
            "role_title",
            "project_role",
            "last_authentication_date",
            "collaborates_in",
        ]);
        return dataToReturn;
    }
    /**
     * logic for generate users from csv file
     *
     * @param users
     * @returns new created users
     */
    async uploadUsers(users) {
        try {
            const usersData = await Promise.all(users.map(async (user) => {
                const randomPassword = utility_1.UtilityService.generateRandomPassword();
                const role = await this.roleRepo.read({ name: user.role_title })?.select("_id").exec();
                return {
                    ...user,
                    password: randomPassword,
                    role: role?._id,
                };
            }));
            const result = await this.userRepo.repo.insertMany(usersData);
            return result;
        }
        catch (err) {
            throw new customAPIError_1.default("Error while uploading users", http_status_codes_1.StatusCodes.BAD_REQUEST);
        }
    }
    /**
     * logic for getting all users
     *
     * @returns all users
     */
    async getAllUsers() {
        this.hasPermission(ability_1.Action.Read, ability_1.Subjects.User);
        const users = await this.userRepo.readAll()?.exec();
        return users;
    }
    /**
     * logic for getting one user data
     *
     * @param id
     * @returns user data
     */
    async getOneUserData(id) {
        this.hasPermission(ability_1.Action.Read, ability_1.Subjects.User);
        const user = await this.userRepo
            .readById(id)
            ?.populate("company access role project_role job collaborates_in")
            .exec();
        return user;
    }
    /**
     * logic for getting users roles list
     *
     * @returns users roles
     */
    async getUsersRoles() {
        this.hasPermission(ability_1.Action.Read, ability_1.Subjects.Role);
        const roles = await this.roleRepo.readAll()?.lean().exec();
        return roles;
    }
    /**
     * logic for updating user data
     *
     * @param id
     * @param data
     * @returns updated user data
     */
    async updateUserData(id, data) {
        const user = await this.userRepo.readById(id)?.exec();
        this.hasPermission(ability_1.Action.Update, user);
        if (user) {
            Object.assign(user, data);
            const updatedUser = await user.save();
            return updatedUser;
        }
    }
    /**
     * logic for updating user email
     *
     * @param id
     * @param email
     * @returns Updated user
     */
    async updateUserEmail(id, email) {
        const user = await this.userRepo.readById(id)?.exec();
        this.hasPermission(ability_1.Action.Update, user, "email");
        if (user) {
            user.email = email;
            await user.save();
            return user;
        }
    }
    /**
     * logic for updating user password
     *
     * @param id
     * @param password
     * @returns updated user
     */
    async updateUserPassword(id, password) {
        (0, validatePassword_1.default)(password);
        const user = await this.userRepo.readById(id)?.exec();
        this.hasPermission(ability_1.Action.Update, user, "password");
        if (user) {
            user.password = password;
            await user.save();
            return user;
        }
    }
    /**
     * logic for updating user role
     *
     * @param id
     * @param data
     * @returns updated user
     */
    async updateUserRole(id, data) {
        const { role, role_title } = data;
        const user = await this.userRepo.readById(id)?.exec();
        this.hasPermission(ability_1.Action.Update, user, "role");
        if (user) {
            user.role = role;
            user.role_title = role_title;
            await user.save();
            return user;
        }
    }
    /**
     * logic for updating user project role
     *
     * @param id
     * @param data
     * @returns updated user
     */
    async updateUserProjectRole(id, data) {
        const { project_role, project_role_title } = data;
        const user = await this.userRepo.readById(id)?.exec();
        this.hasPermission(ability_1.Action.Update, user, "project_role");
        if (user) {
            user.project_role = project_role;
            user.project_role_title = project_role_title;
            await user.save();
            return user;
        }
    }
    /**
     * logic for updating user access
     *
     * @param id
     * @param access
     * @returns updated user
     */
    async updateUserAccess(id, access) {
        const user = await this.userRepo.readById(id)?.exec();
        this.hasPermission(ability_1.Action.Update, user, "access");
        if (user) {
            // check if module already exists in user's access array
            const alreadyIn = user.access.some((m) => m.toString() === access.toString());
            if (alreadyIn) {
                throw new customAPIError_1.default("Module already in user's access", http_status_codes_1.StatusCodes.BAD_REQUEST);
            }
            else {
                user.access.push(access);
            }
            await user.save();
            return user;
        }
    }
    /**
     * logic for updating user status
     *
     * @param id
     * @param status
     * @returns updated user
     */
    async updateUserStatus(id, status) {
        const user = await this.userRepo.readById(id)?.exec();
        this.hasPermission(ability_1.Action.Update, user, "status");
        if (user) {
            user.status = status;
            await user.save();
            return user;
        }
    }
    /**
     * logic for updating user company
     *
     * @param id
     * @param company
     * @returns updated user
     */
    async updateUserCompany(id, company) {
        const user = await this.userRepo.readById(id)?.exec();
        this.hasPermission(ability_1.Action.Update, user, "company");
        if (user) {
            user.company = company;
            await user.save();
            return user;
        }
    }
    /**
     * logic for updating user collaborates in
     *
     * @param id
     * @param collaborates_in
     * @returns updated user
     */
    async updateUserCollaboratesCompanies(id, collaborates_in) {
        const user = await this.userRepo.readById(id)?.exec();
        this.hasPermission(ability_1.Action.Update, user, "collaborates_in");
        if (user) {
            // check if company already exists in user's collaborates_in array
            const alreadyIn = user.collaborates_in.some((c) => c.toString() === collaborates_in.toString());
            if (alreadyIn) {
                throw new customAPIError_1.default("Company already in user's collaborates_in", http_status_codes_1.StatusCodes.BAD_REQUEST);
            }
            else {
                user.collaborates_in.push(collaborates_in);
            }
            await user.save();
            return user;
        }
    }
    /**
     * logic for getting users project list
     *
     * @param userId
     * @returns user's projects
     */
    async getUserProjects(userId) {
        this.hasPermission(ability_1.Action.Read, ability_1.Subjects.Project);
        const filter = {
            $or: [{ created_by: userId }, { project_admin: userId }, { participant_users: { $in: [userId] } }],
        };
        const projects = await this.projectRepo.readAll(filter)?.exec();
        return projects;
    }
    /**
     * logic for getting users missions list
     *
     * @param userId
     * @returns user's missions
     */
    async getUserMissions(userId) {
        this.hasPermission(ability_1.Action.Read, ability_1.Subjects.Mission);
        const filter = {
            $or: [{ created_by: userId }, { mission_manager: userId }, { assigned_to_users: { $in: [userId] } }],
        };
        const missions = await this.missionRepo.readAll(filter)?.exec();
        return missions;
    }
    /**
     * logic for getting users tasks list
     *
     * @param userId
     * @param project_id
     * @returns user's tasks
     */
    async getUserTasks(userId, project_id) {
        this.hasPermission(ability_1.Action.Read, ability_1.Subjects.Task);
        const filter = {
            $or: [{ created_by: userId }, { assigned_to_users: { $in: [userId] } }],
        };
        const tasks = await this.taskRepo.readAll(filter)?.exec();
        const res = tasks?.filter((task) => task.mission_id.project_id.toString() === project_id);
        return res;
    }
}
exports.UserBusiness = UserBusiness;
