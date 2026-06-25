"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectTypeRepository = void 0;
const helper_1 = require("../../helper");
const project_type_model_1 = __importDefault(require("./project-type.model"));
class ProjectTypeRepository extends helper_1.AbsRepository {
    constructor() {
        super(project_type_model_1.default);
    }
}
exports.ProjectTypeRepository = ProjectTypeRepository;
