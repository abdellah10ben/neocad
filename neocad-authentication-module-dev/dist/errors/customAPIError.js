"use strict";
// Here we create a custom Error class so that we can send the error code to the errors handlers
Object.defineProperty(exports, "__esModule", { value: true });
class CustomAPIError extends Error {
    statusCode;
    constructor(message, status) {
        super(message);
        this.statusCode = status;
    }
}
exports.default = CustomAPIError;
