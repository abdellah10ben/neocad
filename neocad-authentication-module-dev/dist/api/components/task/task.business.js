"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskBusiness = void 0;
const http_status_codes_1 = require("http-status-codes");
const customAPIError_1 = __importDefault(require("../../../errors/customAPIError"));
const task_category_repository_1 = require("./task-category/task-category.repository");
const task_repository_1 = require("./task.repository");
class TaskBusiness {
    taskRepo = new task_repository_1.TaskRepository();
    taskCategoryRepo = new task_category_repository_1.TaskCategoryRepository();
    constructor() { }
    /**
     * logic for adding a new task
     *
     * @param data
     * @returns new created task
     */
    async addNewTask(data) {
        const newTask = this.taskRepo.createOne(data);
        await newTask?.save();
        return newTask;
    }
    /**
     * logic for getting all task of a mission
     *
     * @returns all task of a mission
     */
    async getAllTasks(queryFilter) {
        if (Object.keys(queryFilter).length === 0 && !queryFilter.mission_id) {
            throw new customAPIError_1.default("It's not possible to get all tasks. You must provide a mission_id query filter to get tasks's of a project", http_status_codes_1.StatusCodes.BAD_REQUEST);
        }
        const tasks = await this.taskRepo.readAll(queryFilter)?.exec();
        return tasks;
    }
    /**
     * logic for getting a task by id
     *
     * @param id
     * @returns task
     */
    async getOneTask(id) {
        const task = await this.taskRepo.readById(id)?.exec();
        return task;
    }
    /**
     * logic for updating a task
     *
     * @param id
     * @param data
     * @returns updated task
     */
    async updateTaskData(id, data) {
        const task = await this.taskRepo.readById(id)?.exec();
        if (task) {
            Object.assign(task, data);
            await task.save();
            return task;
        }
    }
    /**
     * logic for adding a new task category
     *
     * @param data
     * @returns new created task category
     */
    async addNewTaskCategory(data) {
        const taskCategory = this.taskCategoryRepo.createOne(data);
        await taskCategory?.save();
        return taskCategory;
    }
    /**
     * logic for getting all task categories
     *
     * @returns all task categories
     */
    async getAllTaskCategories(queryFilter) {
        if (Object.keys(queryFilter).length === 0) {
            throw new customAPIError_1.default("It's not possible to get all task categories. You must provide a project_id query filter to get task categories's of a project", http_status_codes_1.StatusCodes.BAD_REQUEST);
        }
        const taskCategories = await this.taskCategoryRepo.readAll(queryFilter)?.exec();
        return taskCategories;
    }
    /**
     * logic for adding an user to a task
     *
     * @param taskId
     * @param users
     * @returns task
     */
    async addUserToTask(taskId, users) {
        const task = await this.taskRepo.readById(taskId)?.exec();
        if (task) {
            // check if user is already in the task
            const alreadyInTask = task.assigned_to_users.filter((taskUser) => {
                return users.filter((user) => taskUser._id.toString() === user.toString()).length > 0;
            });
            if (alreadyInTask.length > 0) {
                const usersIn = alreadyInTask.map((company) => company._id).join(", ");
                throw new customAPIError_1.default(`Users: ${usersIn} are already in this task`, http_status_codes_1.StatusCodes.BAD_REQUEST);
            }
            // add user to task
            const newArrOfUsers = [...task.assigned_to_users, ...users];
            task.assigned_to_users = newArrOfUsers;
            await task.save();
        }
        return task;
    }
    /**
     * logic for adding an company to a task
     *
     * @param taskId
     * @param companies
     * @returns task
     */
    async addCompanyToTask(taskId, companies) {
        const task = await this.taskRepo.readById(taskId)?.exec();
        if (task) {
            // check if company is already in the task
            const alreadyInTask = task.assigned_to_companies.filter((taskCompany) => {
                return companies.filter((company) => taskCompany._id.toString() === company.toString()).length > 0;
            });
            if (alreadyInTask.length > 0) {
                const companiesIn = alreadyInTask.map((company) => company._id).join(", ");
                throw new customAPIError_1.default(`Companies: ${companiesIn} are already in this task`, http_status_codes_1.StatusCodes.BAD_REQUEST);
            }
            // add company to task
            const newArrOfCompanies = [...task.assigned_to_companies, ...companies];
            task.assigned_to_companies = newArrOfCompanies;
            await task.save();
        }
        return task;
    }
    /**
     * logic for getting task's participants
     *
     * @param taskId
     * @param type
     * @returns task participants by type
     */
    async getTaskParticipants(taskId, type) {
        const task = await this.taskRepo.readById(taskId)?.exec();
        if (task) {
            if (type === "users") {
                return task.assigned_to_users;
            }
            else if (type === "companies") {
                return task.assigned_to_companies;
            }
            else {
                return {
                    users: task.assigned_to_users,
                    companies: task.assigned_to_companies,
                };
            }
        }
    }
    /**
     * logic for adding a related task to a task
     *
     * @param taskId
     * @param relatedTask
     * @returns related tasks
     */
    async addRelatedTask(taskId, relatedTask) {
        const task = await this.taskRepo.readById(taskId)?.exec();
        if (task) {
            // check if related task is already in the task
            const alreadyInTask = task.related_tasks.some((p) => p._id.toString() === relatedTask);
            if (alreadyInTask)
                throw new customAPIError_1.default("Related task already in task", http_status_codes_1.StatusCodes.BAD_REQUEST);
            // add related task to task
            task.related_tasks.push(relatedTask);
            await task.save();
        }
        return task?.related_tasks;
    }
    /**
     * logic for getting task's related tasks
     *
     * @param taskId
     * @returns related tasks
     */
    async getTaskRelatedTasks(taskId) {
        const task = await this.taskRepo.readById(taskId)?.select("related_tasks").lean().populate("related_tasks").exec();
        return task?.related_tasks;
    }
    /**
     * logic for adding task_checks to a task
     *
     * @param taskId
     * @param taskCheck
     * @returns task_checks
     */
    async addTaskCheck(taskId, taskCheck) {
        const task = await this.taskRepo.readById(taskId)?.exec();
        if (task) {
            // add task_check to task
            task.task_checks.push(taskCheck);
            await task.save();
        }
        return task?.task_checks;
    }
    /**
     * logic for getting task's task_checks
     *
     * @param taskId
     * @returns task_checks
     */
    async getTaskChecks(taskId) {
        const task = await this.taskRepo.readById(taskId)?.select("task_checks").exec();
        return task?.task_checks;
    }
    /**
     * logic for updating task_check
     *
     * @param taskId
     * @param taskCheckId
     * @param taskCheck
     */
    async updateTaskCheck(taskId, taskCheckId, taskCheckData) {
        const task = await this.taskRepo.readById(taskId)?.exec();
        if (task) {
            const taskCheck = task.task_checks.id(taskCheckId);
            if (!taskCheck)
                throw new customAPIError_1.default("This task check does not exist", http_status_codes_1.StatusCodes.NOT_FOUND);
            const { created_by, description, is_checked } = taskCheckData;
            taskCheck.created_by = created_by || taskCheck.created_by;
            taskCheck.description = description || taskCheck.description;
            taskCheck.is_checked = is_checked || taskCheck.is_checked;
            await task.save();
        }
        return task?.task_checks.id(taskCheckId);
    }
    /**
     * logic for adding a plan to a task
     *
     * @param taskId
     * @param plan
     * @returns task's plan
     */
    async addPlanToTask(taskId, plan) {
        const task = await this.taskRepo.readById(taskId)?.exec();
        if (task) {
            task.plan = plan;
            await task.save();
        }
        return task?.plan;
    }
    /**
     * logic for getting task's plan
     *
     * @param taskId
     * @returns task's plan
     */
    async getTaskPlan(taskId) {
        const task = await this.taskRepo.readById(taskId)?.select("plan").lean().populate("plan").exec();
        return task?.plan;
    }
    /**
     * logic for adding a file to a task
     *
     * @param taskId
     * @param file
     * @returns task's files
     */
    async addFileToTask(taskId, file) {
        const task = await this.taskRepo.readById(taskId)?.exec();
        if (task) {
            // check if file is already in the task
            const alreadyInTask = task.files.some((p) => p._id.toString() === file);
            if (alreadyInTask)
                throw new customAPIError_1.default("File already in task", http_status_codes_1.StatusCodes.BAD_REQUEST);
            // add file to task
            task.files.push(file);
            await task.save();
        }
        return task?.files;
    }
    /**
     * logic for getting task's files
     *
     * @param taskId
     * @returns task's files
     */
    async getTaskFiles(taskId) {
        const task = await this.taskRepo.readById(taskId)?.select("files").lean().populate("files").exec();
        return task?.files;
    }
}
exports.TaskBusiness = TaskBusiness;
