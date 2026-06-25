import _ from "lodash";
import { Types } from "mongoose";
import { StatusCodes } from "http-status-codes";
import CustomAPIError from "../../../errors/customAPIError";

import { MissionRepository } from "../mission/mission.repository";
import { ProjectRepository } from "../project/project.repository";
import { RoleRepository } from "../role/role.repository";
import { TaskRepository } from "../task/task.repository";
import { UserRepository } from "./user.repository";

import { AbsComponentBusiness } from "../helper";
import { Action, Subjects } from "../../../config/ability";
import validatePassword from "../../../validation/validatePassword";
import { UtilityService } from "../../../services/utility";
import { ICompany } from "../company/company.model";

export class UserBusiness extends AbsComponentBusiness {
	private readonly userRepo: UserRepository = new UserRepository();
	private readonly roleRepo: RoleRepository = new RoleRepository();
	private readonly projectRepo: ProjectRepository = new ProjectRepository();
	private readonly missionRepo: MissionRepository = new MissionRepository();
	private readonly taskRepo: TaskRepository = new TaskRepository();

	/**
	 * logic for adding a new user
	 *
	 * @param data
	 * @returns new created user
	 */
	async addUser(data: any) {
		this.hasPermission(Action.Create, Subjects.User);

		// validate password
		validatePassword(data.password);

		const newUser = this.userRepo.createOne(data);
		await newUser?.save();
		const dataToReturn = _.pick(newUser, [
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
	async uploadUsers(users: any) {
		try {
			const usersData = await Promise.all(
				users.map(async (user: any) => {
					const randomPassword = UtilityService.generateRandomPassword();
					const role = await this.roleRepo.read({ name: user.role_title })?.select("_id").exec();
					return {
						...user,
						password: randomPassword,
						role: role?._id,
					};
				})
			);

			const result = await this.userRepo.repo.insertMany(usersData);
			return result;
		} catch (err) {
			throw new CustomAPIError("Error while uploading users", StatusCodes.BAD_REQUEST);
		}
	}

	/**
	 * logic for getting all users
	 *
	 * @returns all users
	 */
	async getAllUsers() {
		this.hasPermission(Action.Read, Subjects.User);

		const users = await this.userRepo.readAll()?.exec();

		return users;
	}

	/**
	 * logic for getting one user data
	 *
	 * @param id
	 * @returns user data
	 */
	async getOneUserData(id: string) {
		this.hasPermission(Action.Read, Subjects.User);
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
		this.hasPermission(Action.Read, Subjects.Role);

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
	async updateUserData(id: string, data: any) {
		const user = await this.userRepo.readById(id)?.exec();

		this.hasPermission(Action.Update, user);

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
	async updateUserEmail(id: string, email: string) {
		const user = await this.userRepo.readById(id)?.exec();

		this.hasPermission(Action.Update, user, "email");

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
	async updateUserPassword(id: string, password: string) {
		validatePassword(password);

		const user = await this.userRepo.readById(id)?.exec();

		this.hasPermission(Action.Update, user, "password");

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
	async updateUserRole(id: string, data: any) {
		const { role, role_title } = data;
		const user = await this.userRepo.readById(id)?.exec();

		this.hasPermission(Action.Update, user, "role");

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
	async updateUserProjectRole(id: string, data: any) {
		const { project_role, project_role_title } = data;
		const user = await this.userRepo.readById(id)?.exec();

		this.hasPermission(Action.Update, user, "project_role");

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
	async updateUserAccess(id: string, access: Types.ObjectId) {
		const user = await this.userRepo.readById(id)?.exec();

		this.hasPermission(Action.Update, user, "access");

		if (user) {
			// check if module already exists in user's access array
			const alreadyIn = user.access.some((m) => m.toString() === access.toString());
			if (alreadyIn) {
				throw new CustomAPIError("Module already in user's access", StatusCodes.BAD_REQUEST);
			} else {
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
	async updateUserStatus(id: string, status: string) {
		const user = await this.userRepo.readById(id)?.exec();

		this.hasPermission(Action.Update, user, "status");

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
	async updateUserCompany(id: string, company: Types.ObjectId & ICompany) {
		const user = await this.userRepo.readById(id)?.exec();

		this.hasPermission(Action.Update, user, "company");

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
	async updateUserCollaboratesCompanies(id: string, collaborates_in: Types.ObjectId) {
		const user = await this.userRepo.readById(id)?.exec();

		this.hasPermission(Action.Update, user, "collaborates_in");

		if (user) {
			// check if company already exists in user's collaborates_in array
			const alreadyIn = user.collaborates_in.some((c) => c.toString() === collaborates_in.toString());
			if (alreadyIn) {
				throw new CustomAPIError("Company already in user's collaborates_in", StatusCodes.BAD_REQUEST);
			} else {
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
	async getUserProjects(userId: string) {
		this.hasPermission(Action.Read, Subjects.Project);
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
	async getUserMissions(userId: string) {
		this.hasPermission(Action.Read, Subjects.Mission);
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
	async getUserTasks(userId: string, project_id: any) {
		this.hasPermission(Action.Read, Subjects.Task);
		const filter = {
			$or: [{ created_by: userId }, { assigned_to_users: { $in: [userId] } }],
		};
		const tasks = await this.taskRepo.readAll(filter)?.exec();
		const res = tasks?.filter((task) => task.mission_id.project_id.toString() === project_id);

		return res;
	}
}
