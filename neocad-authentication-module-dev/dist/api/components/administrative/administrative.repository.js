"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdministrativeDocumentRepository = void 0;
const helper_1 = require("../helper");
const administrative_model_1 = __importDefault(require("./administrative.model"));
class AdministrativeDocumentRepository extends helper_1.AbsRepository {
    constructor() {
        super(administrative_model_1.default);
    }
}
exports.AdministrativeDocumentRepository = AdministrativeDocumentRepository;
