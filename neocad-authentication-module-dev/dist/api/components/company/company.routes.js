"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompanyRoutes = void 0;
const express_1 = require("express");
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const express_validator_1 = require("express-validator");
const auth_1 = require("../../../services/auth");
const checkIdParam_1 = require("../../middleware/checkIdParam");
const uploadCSV_1 = require("../../middleware/uploadCSV");
const company_controller_1 = require("./company.controller");
class CompanyRoutes {
    controller = new company_controller_1.CompanyController();
    router = (0, express_1.Router)();
    checkIdParam = new checkIdParam_1.CheckIdParam();
    authService;
    constructor(defaultStrategy) {
        this.authService = new auth_1.AuthService();
        this.initRoutes();
    }
    initRoutes() {
        // handle routes's id validation
        this.router.param("companyId", this.checkIdParam.checkId);
        // ===== BASE ENDPOINTS ===== //
        // add a new company
        this.router.post("/", [], (0, express_async_handler_1.default)(this.controller.httpAddNewCompany));
        // get all companies
        this.router.get("/", [], (0, express_async_handler_1.default)(this.controller.httpGetCompaniesList));
        // route for uploading multiple companies via a csv file
        this.router.post("/upload", [uploadCSV_1.uploadCSV, uploadCSV_1.parseCSVMiddleware], (0, express_async_handler_1.default)(this.controller.httpUploadCompanies));
        // route for getting sirene api token
        this.router.get("/sirene-token", [], (0, express_async_handler_1.default)(this.controller.httpGetSireneToken));
        // ===== COMPANY TYPES ENDPOINTS ===== //
        // add a new company type
        this.router.post("/types", [], (0, express_async_handler_1.default)(this.controller.httpAddNewCompanyType));
        // get all company types
        this.router.get("/types", [], (0, express_async_handler_1.default)(this.controller.httpGetCompanyTypeList));
        // ===== SINGLE COMPANY ENDPOINTS ===== //
        // get the data of a specific company
        this.router.get("/:companyId", (0, express_async_handler_1.default)(this.controller.httpGetCompanyData));
        // update company data
        this.router.patch("/:companyId", [
            (0, express_validator_1.check)(["company_type", "administrator", "status", "parent_company", "access"])
                .not()
                .exists()
                .withMessage((_, { path }) => `route not valid for updating ${path}`),
            this.authService.validateRequest,
        ], (0, express_async_handler_1.default)(this.controller.httpUpdateCompanyData));
        // update company type
        this.router.patch("/:companyId/update-company-type", [], (0, express_async_handler_1.default)(this.controller.httpUpdateTypeOfCompany));
        // update company administrator
        this.router.patch("/:companyId/update-administrator", [], (0, express_async_handler_1.default)(this.controller.httpUpdateCompanyAdministrator));
        // update company status
        this.router.patch("/:companyId/update-status", [], (0, express_async_handler_1.default)(this.controller.httpUpdateCompanyStatus));
        // update company parent company
        this.router.patch("/:companyId/update-parent-company", [], (0, express_async_handler_1.default)(this.controller.httpUpdateCompanyParentCompany));
        // update company access
        this.router.patch("/:companyId/update-access", [], (0, express_async_handler_1.default)(this.controller.httpUpdateCompanyAccess));
        // ===== SINGLE COMPANY'S MODULES - USERS - PROJECTS - MISSIONS - TASKS ENDPOINTS ===== //
        // TODO specify roles for these routes
        // get the list of users of a specific company
        this.router.get("/:companyId/users", [], (0, express_async_handler_1.default)(this.controller.httpGetCompanyUsers));
        // get the list of projects of a specific company
        this.router.get("/:companyId/projects", [], (0, express_async_handler_1.default)(this.controller.httpGetCompanyProjects));
        // get the list of missions of a specific company
        this.router.get("/:companyId/missions", [], (0, express_async_handler_1.default)(this.controller.httpGetCompanyMissions));
        // get the list of users of a specific company
        this.router.get("/:companyId/tasks", [], (0, express_async_handler_1.default)(this.controller.httpGetCompanyTasks));
    }
}
exports.CompanyRoutes = CompanyRoutes;
