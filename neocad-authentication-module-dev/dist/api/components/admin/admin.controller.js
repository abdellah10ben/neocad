"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminController = void 0;
const http_status_codes_1 = require("http-status-codes");
const logger_1 = require("../../../config/logger");
const admin_business_1 = require("./admin.business");
class AdminController {
    adminUserBusiness = new admin_business_1.AdminBusiness();
    /**
     * Add a new neocad admin user
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddNewAdminUser = async (req, res) => {
        const user = await this.adminUserBusiness.addAdminUser(req.body);
        return res.status(http_status_codes_1.StatusCodes.CREATED).json({ success: true, results: user });
    };
    /**
     * Get all neocad admin users
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetAdminUsersList = async (req, res) => {
        // fetch all admin user from the db
        const adminUserList = await this.adminUserBusiness.getAdminUsersList();
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: adminUserList });
    };
    /**
     * Update admin user data
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpUpdateAdminData = async (req, res) => {
        const { adminUserId } = req.params;
        const data = req.body;
        // update admin user data
        const updatedAdminUser = await this.adminUserBusiness.updateAdminUserData(adminUserId, data);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: updatedAdminUser });
    };
    /**
     * Update admin user email
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpUpdateAdminEmail = async (req, res) => {
        const { adminUserId } = req.params;
        const { email } = req.body;
        // update admin user email
        const updatedAdminUser = await this.adminUserBusiness.updateAdminUserEmail(adminUserId, email);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: updatedAdminUser });
    };
    /**
     * Update admin user password
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpUpdateAdminPassword = async (req, res) => {
        const { adminUserId } = req.params;
        const { password } = req.body;
        // update admin user password
        const updatedAdminUser = await this.adminUserBusiness.updateAdminUserPassword(adminUserId, password);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: updatedAdminUser });
    };
    /**
     * Update admin user role
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpUpdateAdminRole = async (req, res) => {
        const { adminUserId } = req.params;
        // update admin user role
        const updatedAdminUser = await this.adminUserBusiness.updateAdminUserRole(adminUserId, req.body);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: updatedAdminUser });
    };
    /**
     * Update admin user status
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpUpdateAdminStatus = async (req, res) => {
        const { adminUserId } = req.params;
        const { status } = req.body;
        // update admin user status
        const updatedAdminUser = await this.adminUserBusiness.updateAdminUserStatus(adminUserId, status);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: updatedAdminUser });
    };
    /**
     * Get all neocad roles
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetRolesList = async (req, res) => {
        const roles = await this.adminUserBusiness.getNeocadRolesList();
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: roles });
    };
    /**
     * Get an admin user data by id
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetOneAdminUserDataById = async (req, res) => {
        const { adminUserId } = req.params;
        // find admin user
        const adminUser = await this.adminUserBusiness.getOneAdminUser(adminUserId);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: adminUser });
    };
    /**
     * Setup a new company
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpSetupCompany = async (req, res) => {
        const data = req.body;
        // create a new company
        const newCompany = await this.adminUserBusiness.setupCompany(data);
        return res.status(http_status_codes_1.StatusCodes.CREATED).json({ success: true, results: newCompany });
    };
    /**
     * Setup a new user
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpSetupUser = async (req, res) => {
        const data = req.body;
        // create a new user
        const { newUser, randomPassword } = await this.adminUserBusiness.setupUser(data);
        if (newUser) {
            // TODO here send email to user with id and temporary random password
            logger_1.logger.success(randomPassword);
        }
        return res.status(http_status_codes_1.StatusCodes.CREATED).json({ success: true, results: newUser });
    };
    /**
     * Set company administrator
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpSetCompanyAdministrator = async (req, res) => {
        const { companyId } = req.params;
        const { user: userId } = req.body;
        // set company administrator
        const updatedCompany = await this.adminUserBusiness.setCompanyAdministrator(companyId, userId);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: updatedCompany });
    };
}
exports.AdminController = AdminController;
