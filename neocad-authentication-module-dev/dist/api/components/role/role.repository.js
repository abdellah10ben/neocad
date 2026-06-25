"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoleRepository = void 0;
const helper_1 = require("../helper");
const role_model_1 = __importDefault(require("./role.model"));
class RoleRepository extends helper_1.AbsRepository {
    constructor() {
        super(role_model_1.default);
    }
}
exports.RoleRepository = RoleRepository;
