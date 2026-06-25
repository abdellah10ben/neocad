import _ from "lodash";

import validatePassword from "../../../validation/validatePassword";
import { Action, Subjects } from "../../../config/ability";
import { UtilityService } from "../../../services/utility";
import { CompanyRepository } from "../company/company.repository";
import { NeocadRoleRepository } from "../neocad-role/neocad-role.repository";
import { UserRepository } from "../user/user.repository";
import { AdminUserRepository } from "./admin.repository";
import { AbsComponentBusiness } from "../helper";

export class AdminBusiness extends AbsComponentBusiness {
	private readonly userRepo: UserRepository = new UserRepository();
	private readonly adminUserRepo: AdminUserRepository = new AdminUserRepository();
	private readonly neocadRoleRepo: NeocadRoleRepository = new NeocadRoleRepository();
	private readonly companyRepo: CompanyRepository = new CompanyRepository();

	/**
	 * business logic for adding a new admin user
	 *
	 * @param data request body data
	 * @returns created admin user
	 */
	async addAdminUser(data: any) {
		this.hasPermission(Action.Create, Subjects.AdminUser);

		const newAdminUser = this.adminUserRepo.createOne(data);
		await newAdminUser?.save();
		const dataToReturn = _.pick(newAdminUser, [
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
	async getOneAdminUser(id: string) {
		this.hasPermission(Action.Read, Subjects.AdminUser);
		const adminUser = await this.adminUserRepo.readById(id)?.lean().populate("role").exec();

		return adminUser;
	}

	/**
	 * logic for getting all admin users
	 *
	 * @returns all admin users
	 */
	async getAdminUsersList() {
		this.hasPermission(Action.Read, Subjects.AdminUser);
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
	async updateAdminUserData(id: string, data: any) {
		const adminUser = await this.adminUserRepo.readById(id)?.exec();

		this.hasPermission(Action.Update, adminUser);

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
	async updateAdminUserEmail(id: string, email: string) {
		const adminUser = await this.adminUserRepo.readById(id)?.exec();

		this.hasPermission(Action.Update, adminUser, "email");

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
	async updateAdminUserPassword(id: string, password: string) {
		validatePassword(password);

		const adminUser = await this.adminUserRepo.readById(id)?.exec();

		this.hasPermission(Action.Update, adminUser, "password");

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
	async updateAdminUserRole(id: string, data: any) {
		const { role, role_title } = data;
		const adminUser = await this.adminUserRepo.readById(id)?.exec();

		this.hasPermission(Action.Update, adminUser, "role");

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
	async updateAdminUserStatus(id: string, status: string) {
		const adminUser = await this.adminUserRepo.readById(id)?.exec();

		this.hasPermission(Action.Update, adminUser, "status");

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
		this.hasPermission(Action.Read, Subjects.NeocadRole);
		const roles = await this.neocadRoleRepo.readAll();

		return roles;
	}

	/**
	 * logic for setting up a company in db
	 *
	 * @param data
	 * @returns new company created data
	 */
	async setupCompany(data: any) {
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
	async setupUser(data: any) {
		const randomPassword = UtilityService.generateRandomPassword();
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
	async setCompanyAdministrator(companyId: any, userId: any) {
		const company = await this.companyRepo.readById(companyId)?.exec();

		if (company) {
			company.administrator = userId;
			await company.save();

			return company;
		}
	}
}
