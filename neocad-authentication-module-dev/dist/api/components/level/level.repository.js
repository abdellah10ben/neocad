"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LevelRepository = void 0;
const helper_1 = require("../helper");
const level_model_1 = __importDefault(require("./level.model"));
class LevelRepository extends helper_1.AbsRepository {
    constructor() {
        super(level_model_1.default);
    }
}
exports.LevelRepository = LevelRepository;
