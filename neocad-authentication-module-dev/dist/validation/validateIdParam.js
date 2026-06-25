"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_codes_1 = require("http-status-codes");
const mongoose_1 = require("mongoose");
const customAPIError_1 = __importDefault(require("../errors/customAPIError"));
/**
 * Check the id to see if it's not empty and it's type objectId
 * @param {string} id
 * @return boolean
 */
function validateIdParam(id) {
    let isValid = true;
    if (!id) {
        isValid = false;
        throw new customAPIError_1.default("Please provide a id", http_status_codes_1.StatusCodes.BAD_REQUEST);
    }
    if (!(0, mongoose_1.isValidObjectId)(id)) {
        isValid = false;
        throw new customAPIError_1.default("The provided id is not a valid ObjectId", http_status_codes_1.StatusCodes.BAD_REQUEST);
    }
    return isValid;
}
exports.default = validateIdParam;
