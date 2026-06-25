"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JobRepository = void 0;
const helper_1 = require("../helper");
const job_model_1 = __importDefault(require("./job.model"));
class JobRepository extends helper_1.AbsRepository {
    constructor() {
        super(job_model_1.default);
    }
}
exports.JobRepository = JobRepository;
