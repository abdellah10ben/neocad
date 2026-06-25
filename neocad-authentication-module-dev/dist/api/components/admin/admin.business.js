"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminBusiness = void 0;
const lodash_1 = __importDefault(require("lodash"));
const validatePassword_1 = __importDefault(require("../../../validation/validatePassword"));
const ability_1 = require("../../../config/ability");
const utility_1 = require("../../../services/utility");
const company_repository_1 = require("../company/company.repository");
const neocad_role_repository_1 = require("../neocad-role/neocad-role.repository");
const user_repository_1 = require("../user/user.repository");
const admin_repository_1 = require("./admin.repository");
const helper_1 = require("../helper");
class AdminBusiness extends helper_1.AbsComponentBusiness {
    userRepo = new user_repository_1.UserRepository();
    adminUserRepo = new admin_repository_1.AdminUserRepository();
    neocadRoleRepo = new neocad_role_repository_1.NeocadRoleRepository();
    companyRepo = new company_repository_1.CompanyRepository();
    /**
     * business logic for adding a new admin user
     *
     * @param data request body data
     * @returns created admin user
     */
    async addAdminUser(data) {
        this.hasPermission(ability_1.Action.Create, ability_1.Subjects.AdminUser);
        const newAdminUser = this.adminUserRepo.createOne(data);
        await newAdminUser?.save();
        const dataToReturn = lodash_1.default.pick(newAdminUser, [
            "_id",
            "firstname",
            "lastname",
            "email",
            "company",
            "status",
            "createdAt",
            "role",
            "is_verified",
            "last_authentication_date",
        ]);
        return dataToReturn;
    }
    /**
     * Get an admin user data
     *
     * @param id
     * @returns admin user data
     */
    async getOneAdminUser(id) {
        this.hasPermission(ability_1.Action.Read, ability_1.Subjects.AdminUser);
        const adminUser = await this.adminUserRepo.readById(id)?.lean().populate("role").exec();
        return adminUser;
    }
    /**
     * logic for getting all admin users
     *
     * @returns all admin users
     */
    async getAdminUsersList() {
        this.hasPermission(ability_1.Action.Read, ability_1.Subjects.AdminUser);
        const adminUsers = await this.adminUserRepo.readAll()?.lean().populate("role").exec();
        return adminUsers;
    }
    /**
     * logic for updating an admin user data
     *
     * @param id
     * @param data
     * @returns updated admin user
     */
    async updateAdminUserData(id, data) {
        const adminUser = await this.adminUserRepo.readById(id)?.exec();
        this.hasPermission(ability_1.Action.Update, adminUser);
        if (adminUser) {
            Object.assign(adminUser, data);
            const updatedAdminUser = await adminUser.save();
            return updatedAdminUser;
        }
    }
    /**
     * logic for updating an admin user email
     *
     * @param id
     * @param email
     * @returns updated admin user
     */
    async updateAdminUserEmail(id, email) {
        const adminUser = await this.adminUserRepo.readById(id)?.exec();
        this.hasPermission(ability_1.Action.Update, adminUser, "email");
        if (adminUser) {
            Object.assign(adminUser, email);
            const updatedAdminUser = await adminUser.save();
            return updatedAdminUser;
        }
    }
    /**
     * logic for updating an admin user password
     *
     * @param id
     * @param password
     * @returns updated admin user
     */
    async updateAdminUserPassword(id, password) {
        (0, validatePassword_1.default)(password);
        const adminUser = await this.adminUserRepo.readById(id)?.exec();
        this.hasPermission(ability_1.Action.Update, adminUser, "password");
        if (adminUser) {
            Object.assign(adminUser, password);
            const updatedAdminUser = await adminUser.save();
            return updatedAdminUser;
        }
    }
    /**
     * logic for updating adminuser role
     *
     * @param id
     * @param data
     * @returns updated admin user
     */
    async updateAdminUserRole(id, data) {
        const { role, role_title } = data;
        const adminUser = await this.adminUserRepo.readById(id)?.exec();
        this.hasPermission(ability_1.Action.Update, adminUser, "role");
        if (adminUser) {
            adminUser.role = role;
            adminUser.role_title = role_title;
            await adminUser.save();
            return adminUser;
        }
    }
    /**
     * logic for updating adminuser status
     *
     * @param id
     * @param status
     * @returns updated admin user
     */
    async updateAdminUserStatus(id, status) {
        const adminUser = await this.adminUserRepo.readById(id)?.exec();
        this.hasPermission(ability_1.Action.Update, adminUser, "status");
        if (adminUser) {
            adminUser.status = status;
            await adminUser.save();
            return adminUser;
        }
    }
    /**
     * logic for getting all neocad roles
     *
     * @returns all neocad roles
     */
    async getNeocadRolesList() {
        this.hasPermission(ability_1.Action.Read, ability_1.Subjects.NeocadRole);
        const roles = await this.neocadRoleRepo.readAll();
        return roles;
    }
    /**
     * logic for setting up a company in db
     *
     * @param data
     * @returns new company created data
     */
    async setupCompany(data) {
        const newCompany = this.companyRepo.createOne(data);
        await newCompany?.save();
        return newCompany;
    }
    /**
     * logic for setting up a user in db
     *
     * @param data
     * @returns new user created data
     */
    async setupUser(data) {
        const randomPassword = utility_1.UtilityService.generateRandomPassword();
        data.password = randomPassword;
        const newUser = this.userRepo.createOne(data);
        await newUser?.save();
        return { newUser, randomPassword };
    }
    /**
     * logic for setting up company's administrator
     *
     * @param companyId
     * @param userId
     * @returns company data
     */
    async setCompanyAdministrator(companyId, userId) {
        const company = await this.companyRepo.readById(companyId)?.exec();
        if (company) {
            company.administrator = userId;
            await company.save();
            return company;
        }
    }
}
exports.AdminBusiness = AdminBusiness;
