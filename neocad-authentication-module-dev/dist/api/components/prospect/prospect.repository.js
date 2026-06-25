"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProspectRepository = void 0;
const helper_1 = require("../helper");
const prospect_model_1 = __importDefault(require("./prospect.model"));
class ProspectRepository extends helper_1.AbsRepository {
    constructor() {
        super(prospect_model_1.default);
    }
}
exports.ProspectRepository = ProspectRepository;
