import { Handler } from "express";
import { StatusCodes } from "http-status-codes";
import { logger } from "../../../config/logger";

import { IComponentController } from "../helper";
import { AdminBusiness } from "./admin.business";

export class AdminController implements IComponentController {
	private readonly adminUserBusiness: AdminBusiness = new AdminBusiness();

	/**
	 * Add a new neocad admin user
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpAddNewAdminUser: Handler = async (req, res) => {
		const user = await this.adminUserBusiness.addAdminUser(req.body);

		return res.status(StatusCodes.CREATED).json({ success: true, results: user });
	};

	/**
	 * Get all neocad admin users
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetAdminUsersList: Handler = async (req, res) => {
		// fetch all admin user from the db
		const adminUserList = await this.adminUserBusiness.getAdminUsersList();

		return res.status(StatusCodes.OK).json({ success: true, results: adminUserList });
	};

	/**
	 * Update admin user data
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpUpdateAdminData: Handler = async (req, res) => {
		const { adminUserId } = req.params;
		const data = req.body;

		// update admin user data
		const updatedAdminUser = await this.adminUserBusiness.updateAdminUserData(adminUserId, data);

		return res.status(StatusCodes.OK).json({ success: true, results: updatedAdminUser });
	};

	/**
	 * Update admin user email
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpUpdateAdminEmail: Handler = async (req, res) => {
		const { adminUserId } = req.params;
		const { email } = req.body;

		// update admin user email
		const updatedAdminUser = await this.adminUserBusiness.updateAdminUserEmail(adminUserId, email);

		return res.status(StatusCodes.OK).json({ success: true, results: updatedAdminUser });
	};

	/**
	 * Update admin user password
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpUpdateAdminPassword: Handler = async (req, res) => {
		const { adminUserId } = req.params;
		const { password } = req.body;

		// update admin user password
		const updatedAdminUser = await this.adminUserBusiness.updateAdminUserPassword(adminUserId, password);

		return res.status(StatusCodes.OK).json({ success: true, results: updatedAdminUser });
	};

	/**
	 * Update admin user role
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpUpdateAdminRole: Handler = async (req, res) => {
		const { adminUserId } = req.params;
		// update admin user role
		const updatedAdminUser = await this.adminUserBusiness.updateAdminUserRole(adminUserId, req.body);

		return res.status(StatusCodes.OK).json({ success: true, results: updatedAdminUser });
	};

	/**
	 * Update admin user status
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpUpdateAdminStatus: Handler = async (req, res) => {
		const { adminUserId } = req.params;
		const { status } = req.body;
		// update admin user status
		const updatedAdminUser = await this.adminUserBusiness.updateAdminUserStatus(adminUserId, status);

		return res.status(StatusCodes.OK).json({ success: true, results: updatedAdminUser });
	};

	/**
	 * Get all neocad roles
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetRolesList: Handler = async (req, res) => {
		const roles = await this.adminUserBusiness.getNeocadRolesList();

		return res.status(StatusCodes.OK).json({ success: true, results: roles });
	};

	/**
	 * Get an admin user data by id
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetOneAdminUserDataById: Handler = async (req, res) => {
		const { adminUserId } = req.params;

		// find admin user
		const adminUser = await this.adminUserBusiness.getOneAdminUser(adminUserId);

		return res.status(StatusCodes.OK).json({ success: true, results: adminUser });
	};

	/**
	 * Setup a new company
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpSetupCompany: Handler = async (req, res) => {
		const data = req.body;

		// create a new company
		const newCompany = await this.adminUserBusiness.setupCompany(data);

		return res.status(StatusCodes.CREATED).json({ success: true, results: newCompany });
	};

	/**
	 * Setup a new user
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpSetupUser: Handler = async (req, res) => {
		const data = req.body;

		// create a new user
		const { newUser, randomPassword } = await this.adminUserBusiness.setupUser(data);

		if (newUser) {
			// TODO here send email to user with id and temporary random password
			logger.success(randomPassword);
		}

		return res.status(StatusCodes.CREATED).json({ success: true, results: newUser });
	};

	/**
	 * Set company administrator
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpSetCompanyAdministrator: Handler = async (req, res) => {
		const { companyId } = req.params;
		const { user: userId } = req.body;

		// set company administrator
		const updatedCompany = await this.adminUserBusiness.setCompanyAdministrator(companyId, userId);

		return res.status(StatusCodes.OK).json({ success: true, results: updatedCompany });
	};
}
