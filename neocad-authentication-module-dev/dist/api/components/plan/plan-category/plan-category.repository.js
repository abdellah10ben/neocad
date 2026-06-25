"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlanCategoryRepository = void 0;
const helper_1 = require("../../helper");
const plan_category_model_1 = __importDefault(require("./plan-category.model"));
class PlanCategoryRepository extends helper_1.AbsRepository {
    constructor() {
        super(plan_category_model_1.default);
    }
}
exports.PlanCategoryRepository = PlanCategoryRepository;
