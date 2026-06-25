"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobRoutes = void 0;
const express_1 = require("express");
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const auth_1 = require("../../../services/auth");
const checkIdParam_1 = require("../../middleware/checkIdParam");
const job_controller_1 = require("./job.controller");
class JobRoutes {
    controller = new job_controller_1.JobController();
    router = (0, express_1.Router)();
    checkIdParam = new checkIdParam_1.CheckIdParam();
    authService;
    constructor(defaultStrategy) {
        this.authService = new auth_1.AuthService();
        this.initRoutes();
    }
    initRoutes() {
        // request params check
        this.router.param("jobId", this.checkIdParam.checkId);
        // ===== BASE ENDPOINTS ===== //
        // add new job
        this.router.post("/", (0, express_async_handler_1.default)(this.controller.httpAddNewJob));
        // get all jobs
        this.router.get("/", (0, express_async_handler_1.default)(this.controller.httpGetAllJobs));
        // ===== SINGLE JOB ENDPOINTS ===== //
        // get one job
        this.router.get("/:jobId", (0, express_async_handler_1.default)(this.controller.httpGetOneJob));
        // update job
        this.router.patch("/:jobId", (0, express_async_handler_1.default)(this.controller.httpUpdateJob));
    }
}
exports.JobRoutes = JobRoutes;
