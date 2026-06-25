"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LotRepository = void 0;
const helper_1 = require("../helper");
const lot_model_1 = __importDefault(require("./lot.model"));
class LotRepository extends helper_1.AbsRepository {
    constructor() {
        super(lot_model_1.default);
    }
}
exports.LotRepository = LotRepository;
