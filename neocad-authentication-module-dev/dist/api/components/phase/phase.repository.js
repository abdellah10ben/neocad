"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhaseRepository = void 0;
const helper_1 = require("../helper");
const phase_model_1 = __importDefault(require("./phase.model"));
class PhaseRepository extends helper_1.AbsRepository {
    constructor() {
        super(phase_model_1.default);
    }
}
exports.PhaseRepository = PhaseRepository;
