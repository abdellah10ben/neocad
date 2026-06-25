"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectRepository = void 0;
const helper_1 = require("../helper");
const project_model_1 = __importDefault(require("./project.model"));
class ProjectRepository extends helper_1.AbsRepository {
    constructor() {
        super(project_model_1.default);
    }
}
exports.ProjectRepository = ProjectRepository;
