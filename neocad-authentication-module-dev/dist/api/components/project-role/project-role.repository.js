"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectRoleRepository = void 0;
const helper_1 = require("../helper");
const project_role_model_1 = __importDefault(require("./project-role.model"));
class ProjectRoleRepository extends helper_1.AbsRepository {
    constructor() {
        super(project_role_model_1.default);
    }
}
exports.ProjectRoleRepository = ProjectRoleRepository;
