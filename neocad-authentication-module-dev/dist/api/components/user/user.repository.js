"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
const helper_1 = require("../helper");
const user_model_1 = __importDefault(require("./user.model"));
class UserRepository extends helper_1.AbsRepository {
    constructor() {
        super(user_model_1.default);
    }
}
exports.UserRepository = UserRepository;
