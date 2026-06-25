"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminUserRepository = void 0;
const helper_1 = require("../helper");
const admin_model_1 = __importDefault(require("./admin.model"));
class AdminUserRepository extends helper_1.AbsRepository {
    constructor() {
        super(admin_model_1.default);
    }
}
exports.AdminUserRepository = AdminUserRepository;
