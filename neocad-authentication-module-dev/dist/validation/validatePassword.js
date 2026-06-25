"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_codes_1 = require("http-status-codes");
const customAPIError_1 = __importDefault(require("../errors/customAPIError"));
/**
 * We check password respect regex pattern
 * @param {string} password
 * @return boolean
 */
function validatePassword(password) {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    const isPasswordGoodFormat = regex.test(password);
    if (!isPasswordGoodFormat)
        throw new customAPIError_1.default("Password invalid: Your password must have: minimum 8 characters, at least 1 uppercase letter, at least 1 lowercase letter, 1 number and 1 special character(@$!%*?&)", http_status_codes_1.StatusCodes.BAD_REQUEST);
    return isPasswordGoodFormat;
}
exports.default = validatePassword;
