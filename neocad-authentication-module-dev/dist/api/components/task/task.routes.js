"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskRoutes = void 0;
const express_1 = require("express");
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const auth_1 = require("../../../services/auth");
const checkIdParam_1 = require("../../middleware/checkIdParam");
const task_controller_1 = require("./task.controller");
class TaskRoutes {
    controller = new task_controller_1.TaskController();
    router = (0, express_1.Router)();
    checkIdParam = new checkIdParam_1.CheckIdParam();
    authService;
    constructor(defaultStrategy) {
        this.authService = new auth_1.AuthService();
        this.initRoutes();
    }
    initRoutes() {
        // request params check
        this.router.param("taskId", this.checkIdParam.checkId);
        // ===== Base endpoints ===== //
        // Add new task
        this.router.post("/", [], (0, express_async_handler_1.default)(this.controller.httpAddNewTask));
        // get all project's tasks
        this.router.get("/", [], (0, express_async_handler_1.default)(this.controller.httpGetTasksList));
        // ===== task Categories ===== //
        // create task category
        this.router.post("/categories", [], (0, express_async_handler_1.default)(this.controller.httpAddNewTaskCategory));
        // get all task categories
        this.router.get("/categories", [], (0, express_async_handler_1.default)(this.controller.httpGetTaskCategoriesList));
        // ===== Single task ===== //
        // get one task
        this.router.get("/:taskId", [], (0, express_async_handler_1.default)(this.controller.httpGetOnetask));
        // update task data
        this.router.patch("/:taskId", [], (0, express_async_handler_1.default)(this.controller.httpUpdateTaskData));
        // ===== task's users and companies ===== //
        // add users to task
        this.router.post("/:taskId/users", [], (0, express_async_handler_1.default)(this.controller.httpAddUserToTask));
        // add companies to task
        this.router.post("/:taskId/companies", [], (0, express_async_handler_1.default)(this.controller.httpAddCompanyToTask));
        // get all participants of a task (filter by users or companies with the '?type' query params)
        this.router.get("/:taskId/participants", [], (0, express_async_handler_1.default)(this.controller.httpGetTaskParticipants));
        // ===== Related tasks ===== //
        // add related tasks
        this.router.post("/:taskId/related", [], (0, express_async_handler_1.default)(this.controller.httpAddRelatedTask));
        // get all related tasks
        this.router.get("/:taskId/related", [], (0, express_async_handler_1.default)(this.controller.httpGetRelatedTasks));
        // ===== Task checks ===== //
        // add a task check
        this.router.post("/:taskId/checks", [], (0, express_async_handler_1.default)(this.controller.httpAddTaskCheck));
        // get all task checks for a task
        this.router.get("/:taskId/checks", [], (0, express_async_handler_1.default)(this.controller.httpGetTaskChecks));
        // update a specific task check
        this.router.patch("/:taskId/checks/:checkId", [], (0, express_async_handler_1.default)(this.controller.httpUpdateTaskCheck));
        // ===== Plans ===== //
        // add plan to a task
        this.router.post("/:taskId/plans", [], (0, express_async_handler_1.default)(this.controller.httpAddTaskPlan));
        // get task's plans
        this.router.get("/:taskId/plans", [], (0, express_async_handler_1.default)(this.controller.httpGetTaskPlan));
        // ===== Files ===== //
        // add file to a task
        this.router.post("/:taskId/files", [], (0, express_async_handler_1.default)(this.controller.httpAddTaskPlan));
        // get task's files
        this.router.get("/:taskId/files", [], (0, express_async_handler_1.default)(this.controller.httpGetTaskFiles));
    }
}
exports.TaskRoutes = TaskRoutes;
