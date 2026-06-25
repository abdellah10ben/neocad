"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskCategoryRepository = void 0;
const helper_1 = require("../../helper");
const task_category_model_1 = __importDefault(require("./task-category.model"));
class TaskCategoryRepository extends helper_1.AbsRepository {
    constructor() {
        super(task_category_model_1.default);
    }
}
exports.TaskCategoryRepository = TaskCategoryRepository;
