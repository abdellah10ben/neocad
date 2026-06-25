import { StatusCodes } from "http-status-codes";
import { Document } from "mongoose";
import CustomAPIError from "../../../errors/customAPIError";
import { CompanyRepository } from "../company/company.repository";
import { AbsComponentBusiness } from "../helper";
import { MissionRepository } from "../mission/mission.repository";
import { ProjectRepository } from "../project/project.repository";
import { TaskRepository } from "../task/task.repository";
import { UserRepository } from "../user/user.repository";
import { CompanyTypeRepository } from "./company-type/company-type.repository";
import { ICompany } from "./company.model";

export class CompanyBusiness extends AbsComponentBusiness {
	private readonly companyRepo: CompanyRepository = new CompanyRepository();
	private readonly companyTypeRepo: CompanyTypeRepository = new CompanyTypeRepository();
	private readonly userRepo: UserRepository = new UserRepository();
	private readonly projectRepo: ProjectRepository = new ProjectRepository();
	private readonly missionRepo: MissionRepository = new MissionRepository();
	private readonly taskRepo: TaskRepository = new TaskRepository();

	/**
	 * logic for adding a new company
	 *
	 * @param data
	 * @returns new created company
	 */
	async addCompany(data: any) {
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
	async uploadCompanies(companies: any) {
		try {
			const result = await this.companyRepo.repo.insertMany(companies);
			return result;
		} catch (err) {
			throw new CustomAPIError("Error while uploading companies", StatusCodes.BAD_REQUEST);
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
	async getOneCompany(id: string) {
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
	async updateCompanyData(id: string, data: any) {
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
	async updateTypeOfCompany(id: string, company_type: any) {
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
	async updateAdministratorOfCompany(id: string, administrator: any) {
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
	async updateAccessOfCompany(id: string, access: any) {
		const company = await this.companyRepo.readById(id)?.exec();

		if (company) {
			// check if module already exists in company's access array
			const alreadyIn = company.access.some((m) => m.toString() === access);
			if (alreadyIn) {
				throw new CustomAPIError("Module already in company's access", StatusCodes.BAD_REQUEST);
			} else {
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
	async updateStatusOfCompany(id: string, status: any) {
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
	async updateParentCompanyOfCompany(id: string, parent_company: any) {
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
	async addCompanyType(data: any) {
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
	async getCompanyUsers(companyId: string) {
		const users = await this.userRepo.readAll({ company: companyId })?.exec();

		return users;
	}

	/**
	 * logic for getting company's projects
	 *
	 * @param companyId
	 * @returns company's projects
	 */
	async getCompanyProjects(companyId: string) {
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
	async getCompanyMissions(companyId: string) {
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
	async getCompanyTasks(companyId: string) {
		const tasks = await this.taskRepo
			.readAll({ assigned_to_companies: { $in: [companyId] } })
			?.lean()
			.exec();

		return tasks;
	}
}
