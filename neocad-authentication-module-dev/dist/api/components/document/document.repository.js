"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentRepository = void 0;
const helper_1 = require("../helper");
const document_model_1 = __importDefault(require("./document.model"));
class DocumentRepository extends helper_1.AbsRepository {
    constructor() {
        super(document_model_1.default);
    }
}
exports.DocumentRepository = DocumentRepository;
