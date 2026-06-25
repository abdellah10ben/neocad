"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskController = void 0;
const http_status_codes_1 = require("http-status-codes");
const task_business_1 = require("./task.business");
class TaskController {
    taskBusiness = new task_business_1.TaskBusiness();
    /**
     * Add a new task
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddNewTask = async (req, res) => {
        const task = await this.taskBusiness.addNewTask(req.body);
        return res.status(http_status_codes_1.StatusCodes.CREATED).json({ success: true, results: task });
    };
    /**
     * Get all task of a mission. You must provide a mission_id query filter
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetTasksList = async (req, res) => {
        const queryFilter = req.query;
        const tasks = await this.taskBusiness.getAllTasks(queryFilter);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: tasks });
    };
    /**
     * Get one task
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetOnetask = async (req, res) => {
        const { taskId } = req.params;
        const task = await this.taskBusiness.getOneTask(taskId);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: task });
    };
    /**
     * Update task data
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpUpdateTaskData = async (req, res) => {
        const { taskId } = req.params;
        const task = await this.taskBusiness.updateTaskData(taskId, req.body);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: task });
    };
    /**
     * Add a new task category
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddNewTaskCategory = async (req, res) => {
        const taskCategory = await this.taskBusiness.addNewTaskCategory(req.body);
        return res.status(http_status_codes_1.StatusCodes.CREATED).json({ success: true, results: taskCategory });
    };
    /**
     * Get all task categories
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetTaskCategoriesList = async (req, res) => {
        const queryFilter = req.query;
        const taskCategories = await this.taskBusiness.getAllTaskCategories(queryFilter);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: taskCategories });
    };
    /**
     * Add a user to a task
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddUserToTask = async (req, res) => {
        const { taskId } = req.params;
        const { users } = req.body;
        const task = await this.taskBusiness.addUserToTask(taskId, users);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: task });
    };
    /**
     * Add a company to a task
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddCompanyToTask = async (req, res) => {
        const { taskId } = req.params;
        const { companies } = req.body;
        const task = await this.taskBusiness.addCompanyToTask(taskId, companies);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: task });
    };
    /**
     * Get all task participants base on ?type=users or ?type=companies
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetTaskParticipants = async (req, res) => {
        const { taskId } = req.params;
        const { type } = req.query;
        const taskParticipants = await this.taskBusiness.getTaskParticipants(taskId, type);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: taskParticipants });
    };
    /**
     * Add a related task to a task
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddRelatedTask = async (req, res) => {
        const { taskId } = req.params;
        const { relatedTaskId } = req.body;
        const relatedTasks = await this.taskBusiness.addRelatedTask(taskId, relatedTaskId);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: relatedTasks });
    };
    /**
     * Get all related tasks of a task
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetRelatedTasks = async (req, res) => {
        const { taskId } = req.params;
        const relatedTasks = await this.taskBusiness.getTaskRelatedTasks(taskId);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: relatedTasks });
    };
    /**
     * Add a task check to a task
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddTaskCheck = async (req, res) => {
        const { taskId } = req.params;
        const created_by = req.user?._id;
        const data = { ...req.body, created_by };
        const taskChecks = await this.taskBusiness.addTaskCheck(taskId, data);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: taskChecks });
    };
    /**
     * Get all task checks of a task
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetTaskChecks = async (req, res) => {
        const { taskId } = req.params;
        const taskChecks = await this.taskBusiness.getTaskChecks(taskId);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: taskChecks });
    };
    /**
     * Update a task check
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpUpdateTaskCheck = async (req, res) => {
        const { taskId, checkId } = req.params;
        const taskCheckData = req.body;
        const taskCheck = await this.taskBusiness.updateTaskCheck(taskId, checkId, taskCheckData);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: taskCheck });
    };
    /**
     * Add a plan to a task
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddTaskPlan = async (req, res) => {
        const { taskId } = req.params;
        const { plan } = req.body;
        const taskPlan = await this.taskBusiness.addPlanToTask(taskId, plan);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: taskPlan });
    };
    /**
     * Get plan to a task
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetTaskPlan = async (req, res) => {
        const { taskId } = req.params;
        const taskPlan = await this.taskBusiness.getTaskPlan(taskId);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: taskPlan });
    };
    /**
     * Add a file to a task
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddTaskFile = async (req, res) => {
        const { taskId } = req.params;
        const taskFiles = await this.taskBusiness.addFileToTask(taskId, req.body);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: taskFiles });
    };
    /**
     * Get all task's files
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetTaskFiles = async (req, res) => {
        const { taskId } = req.params;
        const taskFiles = await this.taskBusiness.getTaskFiles(taskId);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: taskFiles });
    };
}
exports.TaskController = TaskController;
