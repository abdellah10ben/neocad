"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompanyRepository = void 0;
const helper_1 = require("../helper");
const company_model_1 = __importDefault(require("./company.model"));
class CompanyRepository extends helper_1.AbsRepository {
    constructor() {
        super(company_model_1.default);
    }
}
exports.CompanyRepository = CompanyRepository;
