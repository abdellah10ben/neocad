"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MissionCategoryRepository = void 0;
const helper_1 = require("../../helper");
const mission_category_model_1 = __importDefault(require("./mission-category.model"));
class MissionCategoryRepository extends helper_1.AbsRepository {
    constructor() {
        super(mission_category_model_1.default);
    }
}
exports.MissionCategoryRepository = MissionCategoryRepository;
