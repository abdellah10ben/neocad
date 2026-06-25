"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompanyTypeRepository = void 0;
const helper_1 = require("../../helper");
const company_type_model_1 = __importDefault(require("./company-type.model"));
class CompanyTypeRepository extends helper_1.AbsRepository {
    constructor() {
        super(company_type_model_1.default);
    }
}
exports.CompanyTypeRepository = CompanyTypeRepository;
