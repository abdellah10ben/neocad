"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlanRepository = void 0;
const helper_1 = require("../helper");
const plan_model_1 = __importDefault(require("./plan.model"));
class PlanRepository extends helper_1.AbsRepository {
    constructor() {
        super(plan_model_1.default);
    }
}
exports.PlanRepository = PlanRepository;
