"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StatusRepository = void 0;
const helper_1 = require("../helper");
const status_model_1 = __importDefault(require("./status.model"));
class StatusRepository extends helper_1.AbsRepository {
    constructor() {
        super(status_model_1.default);
    }
}
exports.StatusRepository = StatusRepository;
