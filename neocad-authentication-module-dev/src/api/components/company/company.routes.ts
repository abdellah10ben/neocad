import { Router } from "express";
import asyncErrorHandler from "express-async-handler";
import { body, check } from "express-validator";
import { AuthService, PassportStrategy } from "../../../services/auth";
import { CheckIdParam } from "../../middleware/checkIdParam";
import { parseCSVMiddleware, uploadCSV } from "../../middleware/uploadCSV";

import { IComponentRoutes } from "../helper";
import { CompanyController } from "./company.controller";

export class CompanyRoutes implements IComponentRoutes<CompanyController> {
	readonly controller: CompanyController = new CompanyController();
	readonly router: Router = Router();
	readonly checkIdParam: CheckIdParam = new CheckIdParam();
	authService: AuthService;

	constructor(defaultStrategy?: PassportStrategy) {
		this.authService = new AuthService();
		this.initRoutes();
	}

	initRoutes(): void {
		// handle routes's id validation
		this.router.param("companyId", this.checkIdParam.checkId);

		// ===== BASE ENDPOINTS ===== //
		// add a new company
		this.router.post("/", [], asyncErrorHandler(this.controller.httpAddNewCompany));
		// get all companies
		this.router.get("/", [], asyncErrorHandler(this.controller.httpGetCompaniesList));

		// route for uploading multiple companies via a csv file
		this.router.post(
			"/upload",
			[uploadCSV, parseCSVMiddleware],
			asyncErrorHandler(this.controller.httpUploadCompanies)
		);
		// route for getting sirene api token
		this.router.get("/sirene-token", [], asyncErrorHandler(this.controller.httpGetSireneToken));

		// ===== COMPANY TYPES ENDPOINTS ===== //
		// add a new company type
		this.router.post("/types", [], asyncErrorHandler(this.controller.httpAddNewCompanyType));
		// get all company types
		this.router.get("/types", [], asyncErrorHandler(this.controller.httpGetCompanyTypeList));

		// ===== SINGLE COMPANY ENDPOINTS ===== //
		// get the data of a specific company
		this.router.get("/:companyId", asyncErrorHandler(this.controller.httpGetCompanyData));
		// update company data
		this.router.patch(
			"/:companyId",
			[
				check(["company_type", "administrator", "status", "parent_company", "access"])
					.not()
					.exists()
					.withMessage((_, { path }) => `route not valid for updating ${path}`),
				this.authService.validateRequest,
			],
			asyncErrorHandler(this.controller.httpUpdateCompanyData)
		);
		// update company type
		this.router.patch(
			"/:companyId/update-company-type",
			[],
			asyncErrorHandler(this.controller.httpUpdateTypeOfCompany)
		);
		// update company administrator
		this.router.patch(
			"/:companyId/update-administrator",
			[],
			asyncErrorHandler(this.controller.httpUpdateCompanyAdministrator)
		);
		// update company status
		this.router.patch("/:companyId/update-status", [], asyncErrorHandler(this.controller.httpUpdateCompanyStatus));
		// update company parent company
		this.router.patch(
			"/:companyId/update-parent-company",
			[],
			asyncErrorHandler(this.controller.httpUpdateCompanyParentCompany)
		);
		// update company access
		this.router.patch("/:companyId/update-access", [], asyncErrorHandler(this.controller.httpUpdateCompanyAccess));

		// ===== SINGLE COMPANY'S MODULES - USERS - PROJECTS - MISSIONS - TASKS ENDPOINTS ===== //
		// TODO specify roles for these routes
		// get the list of users of a specific company
		this.router.get("/:companyId/users", [], asyncErrorHandler(this.controller.httpGetCompanyUsers));
		// get the list of projects of a specific company
		this.router.get("/:companyId/projects", [], asyncErrorHandler(this.controller.httpGetCompanyProjects));
		// get the list of missions of a specific company
		this.router.get("/:companyId/missions", [], asyncErrorHandler(this.controller.httpGetCompanyMissions));
		// get the list of users of a specific company
		this.router.get("/:companyId/tasks", [], asyncErrorHandler(this.controller.httpGetCompanyTasks));
	}
}
