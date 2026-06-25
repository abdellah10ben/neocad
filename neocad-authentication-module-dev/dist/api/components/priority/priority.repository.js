"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PriorityRepository = void 0;
const helper_1 = require("../helper");
const priority_model_1 = __importDefault(require("./priority.model"));
class PriorityRepository extends helper_1.AbsRepository {
    constructor() {
        super(priority_model_1.default);
    }
}
exports.PriorityRepository = PriorityRepository;
