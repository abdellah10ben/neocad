"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const http_status_codes_1 = require("http-status-codes");
const user_business_1 = require("../user/user.business");
class UserController {
    userBusiness = new user_business_1.UserBusiness();
    /**
     * Add a new user
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddNewUser = async (req, res) => {
        const user = await this.userBusiness.addUser(req.body);
        return res.status(http_status_codes_1.StatusCodes.CREATED).json({ success: true, results: user });
    };
    /**
     * Upload users with csv file
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpUploadUsers = async (req, res) => {
        const { body } = req;
        const users = await this.userBusiness.uploadUsers(body);
        return res.status(http_status_codes_1.StatusCodes.CREATED).json({ success: true, results: users });
    };
    /**
     * Get all users
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetUsersList = async (req, res) => {
        const users = await this.userBusiness.getAllUsers();
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: users });
    };
    /**
     * Get one user data by id
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetOneUser = async (req, res) => {
        const { userId } = req.params;
        const user = await this.userBusiness.getOneUserData(userId);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: user });
    };
    /**
     * Update user data
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpUpdateUserData = async (req, res) => {
        const { userId } = req.params;
        const user = await this.userBusiness.updateUserData(userId, req.body);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: user });
    };
    /**
     * Update user email
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpUpdateUserEmail = async (req, res) => {
        const { userId } = req.params;
        const user = await this.userBusiness.updateUserEmail(userId, req.body);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: user });
    };
    /**
     * Update user password
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpUpdateUserPassword = async (req, res) => {
        const { userId } = req.params;
        const user = await this.userBusiness.updateUserPassword(userId, req.body);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: user });
    };
    /**
     * Update user role
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpUpdateUserRole = async (req, res) => {
        const { userId } = req.params;
        const user = await this.userBusiness.updateUserRole(userId, req.body);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: user });
    };
    /**
     * Update user project role
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpUpdateUserProjectRole = async (req, res) => {
        const { userId } = req.params;
        const user = await this.userBusiness.updateUserProjectRole(userId, req.body);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: user });
    };
    /**
     * Update user access
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpUpdateUserAccess = async (req, res) => {
        const { userId } = req.params;
        const user = await this.userBusiness.updateUserAccess(userId, req.body);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: user });
    };
    /**
     * Update user status
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpUpdateUserStatus = async (req, res) => {
        const { userId } = req.params;
        const user = await this.userBusiness.updateUserStatus(userId, req.body);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: user });
    };
    /**
     * Update user company
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpUpdateUserCompany = async (req, res) => {
        const { userId } = req.params;
        const user = await this.userBusiness.updateUserCompany(userId, req.body);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: user });
    };
    /**
     * Update user collaborates companies
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpUpdateUserCollaboratesCompanies = async (req, res) => {
        const { userId } = req.params;
        const user = await this.userBusiness.updateUserCollaboratesCompanies(userId, req.body);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: user });
    };
    /**
     * Get users roles list
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetRolesList = async (req, res) => {
        const roles = await this.userBusiness.getUsersRoles();
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: roles });
    };
    /**
     * Get user's projects
     *
     * @param req
     * @param res
     * @returns user's projects
     */
    httpGetUserProjects = async (req, res) => {
        const { userId } = req.params;
        const projects = await this.userBusiness.getUserProjects(userId);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: projects });
    };
    /**
     * Get user's missions
     *
     * @param req
     * @param res
     * @returns user's missions
     */
    httpGetUserMissions = async (req, res) => {
        const { userId } = req.params;
        const missions = await this.userBusiness.getUserMissions(userId);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: missions });
    };
    /**
     * Get user's tasks
     *
     * @param req
     * @param res
     * @returns user's tasks
     */
    httpGetUserTasks = async (req, res) => {
        const { userId } = req.params;
        const { project_id } = req.query;
        const tasks = await this.userBusiness.getUserTasks(userId, project_id);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: tasks });
    };
}
exports.UserController = UserController;
