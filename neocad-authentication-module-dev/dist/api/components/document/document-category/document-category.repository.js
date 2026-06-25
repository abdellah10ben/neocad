"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentCategoryRepository = void 0;
const helper_1 = require("../../helper");
const document_category_model_1 = __importDefault(require("./document-category.model"));
class DocumentCategoryRepository extends helper_1.AbsRepository {
    constructor() {
        super(document_category_model_1.default);
    }
}
exports.DocumentCategoryRepository = DocumentCategoryRepository;
