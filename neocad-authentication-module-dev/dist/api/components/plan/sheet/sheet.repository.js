"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SheetRepository = void 0;
const helper_1 = require("../../helper");
const sheet_model_1 = __importDefault(require("./sheet.model"));
class SheetRepository extends helper_1.AbsRepository {
    constructor() {
        super(sheet_model_1.default);
    }
}
exports.SheetRepository = SheetRepository;
