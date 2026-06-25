"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeamRepository = void 0;
const helper_1 = require("../helper");
const team_model_1 = __importDefault(require("./team.model"));
class TeamRepository extends helper_1.AbsRepository {
    constructor() {
        super(team_model_1.default);
    }
}
exports.TeamRepository = TeamRepository;
