"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModuleRepository = void 0;
const helper_1 = require("../helper");
const module_model_1 = __importDefault(require("./module.model"));
class ModuleRepository extends helper_1.AbsRepository {
    constructor() {
        super(module_model_1.default);
    }
}
exports.ModuleRepository = ModuleRepository;
