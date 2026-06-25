"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const logger_1 = require("../config/logger");
const errorManager_1 = __importDefault(require("./errorManager"));
class ErrorHandler {
    handlerError;
    constructor() {
        this.handlerError = async (error, responseStream) => {
            logger_1.logger.error(error);
            await (0, errorManager_1.default)(error, responseStream);
        };
    }
}
exports.default = ErrorHandler;
