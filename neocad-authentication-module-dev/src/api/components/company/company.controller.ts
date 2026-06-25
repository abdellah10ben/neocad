import { Handler } from "express";
import { StatusCodes } from "http-status-codes";
import axios from "axios";

import { AuthService } from "../../../services/auth";
import { CompanyBusiness } from "./company.business";
import CustomAPIError from "../../../errors/customAPIError";

export class CompanyController {
	private readonly authService: AuthService = new AuthService();
	private readonly companyBusiness: CompanyBusiness = new CompanyBusiness();

	/**
	 * Add a new company
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpAddNewCompany: Handler = async (req, res) => {
		const company = await this.companyBusiness.addCompany(req.body);

		return res.status(StatusCodes.CREATED).json({ success: true, results: company });
	};

	/**
	 * Get all companies
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetCompaniesList: Handler = async (req, res) => {
		const companies = await this.companyBusiness.getAllCompanies();

		return res.status(StatusCodes.OK).json({ success: true, results: companies });
	};

	/**
	 * Get one company data by id
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetCompanyData: Handler = async (req, res) => {
		const { companyId } = req.params;

		const company = await this.companyBusiness.getOneCompany(companyId);

		return res.status(StatusCodes.OK).json({ success: true, results: company });
	};

	/**
	 * Update company data
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpUpdateCompanyData: Handler = async (req, res) => {
		const { companyId } = req.params;

		const company = await this.companyBusiness.updateCompanyData(companyId, req.body);

		return res.status(StatusCodes.OK).json({ success: true, results: company });
	};

	/**
	 * Update type of company
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpUpdateTypeOfCompany: Handler = async (req, res) => {
		const { companyId } = req.params;
		const { company_type } = req.body;

		const company = await this.companyBusiness.updateTypeOfCompany(companyId, company_type);

		return res.status(StatusCodes.OK).json({ success: true, results: company });
	};

	/**
	 * Update company administrator
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpUpdateCompanyAdministrator: Handler = async (req, res) => {
		const { companyId } = req.params;
		const { administrator } = req.body;

		const company = await this.companyBusiness.updateAdministratorOfCompany(companyId, administrator);

		return res.status(StatusCodes.OK).json({ success: true, results: company });
	};

	/**
	 * Update company access
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpUpdateCompanyAccess: Handler = async (req, res) => {
		const { companyId } = req.params;
		const { access } = req.body;

		const company = await this.companyBusiness.updateAccessOfCompany(companyId, access);

		return res.status(StatusCodes.OK).json({ success: true, results: company });
	};

	/**
	 * Update company status
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpUpdateCompanyStatus: Handler = async (req, res) => {
		const { companyId } = req.params;
		const { status } = req.body;

		const company = await this.companyBusiness.updateStatusOfCompany(companyId, status);

		return res.status(StatusCodes.OK).json({ success: true, results: company });
	};

	/**
	 * Update company parent company
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpUpdateCompanyParentCompany: Handler = async (req, res) => {
		const { companyId } = req.params;
		const { parent_company } = req.body;

		const company = await this.companyBusiness.updateParentCompanyOfCompany(companyId, parent_company);

		return res.status(StatusCodes.OK).json({ success: true, results: company });
	};

	/**
	 * Add a new company type
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpAddNewCompanyType: Handler = async (req, res) => {
		const companyType = await this.companyBusiness.addCompanyType(req.body);

		return res.status(StatusCodes.CREATED).json({ success: true, results: companyType });
	};

	/**
	 * Get all company types
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetCompanyTypeList: Handler = async (req, res) => {
		const companyTypes = await this.companyBusiness.getAllCompanyTypes();

		return res.status(StatusCodes.OK).json({ success: true, results: companyTypes });
	};

	/**
	 * Get all users of a company
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetCompanyUsers: Handler = async (req, res) => {
		const { companyId } = req.params;

		const users = await this.companyBusiness.getCompanyUsers(companyId);

		return res.status(StatusCodes.OK).json({ success: true, results: users });
	};

	/**
	 * Get all projects of a company
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetCompanyProjects: Handler = async (req, res) => {
		const { companyId } = req.params;

		const projects = await this.companyBusiness.getCompanyProjects(companyId);

		return res.status(StatusCodes.OK).json({ success: true, results: projects });
	};

	/**
	 * Get all missions of a company
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetCompanyMissions: Handler = async (req, res) => {
		const { companyId } = req.params;

		const missions = await this.companyBusiness.getCompanyMissions(companyId);

		return res.status(StatusCodes.OK).json({ success: true, results: missions });
	};

	/**
	 * Get all tasks of a company
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetCompanyTasks: Handler = async (req, res) => {
		const { companyId } = req.params;

		const tasks = await this.companyBusiness.getCompanyTasks(companyId);

		return res.status(StatusCodes.OK).json({ success: true, results: tasks });
	};

	/**
	 * Upload companies from CSV file
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpUploadCompanies: Handler = async (req, res) => {
		const { body } = req;

		const companies = await this.companyBusiness.uploadCompanies(body);

		return res.status(StatusCodes.CREATED).json({ success: true, results: companies });
	};

	/**
	 * Get Sirene API access token
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetSireneToken: Handler = async (_, res) => {
		try {
			const { data } = await axios.post(
				"https://api.insee.fr/token",
				new URLSearchParams({
					grant_type: "client_credentials",
				}),
				{
					headers: {
						Authorization: "Basic b0NvcWtDZTBFY3VtcWZfVHR1c1ZZVENlYkZZYTpuaU9hNTBNNGNxTE9wYUJnSUZvZlM1T1NxdUVh",
					},
				}
			);
			return res.status(StatusCodes.OK).json({ success: true, results: data.access_token });
		} catch (err: any) {
			throw new CustomAPIError(err.response.data.error_description, err.response.status);
		}
	};
}
