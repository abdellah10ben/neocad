"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_codes_1 = require("http-status-codes");
const logger_1 = require("../config/logger");
async function crashIfUntrustedErrorOrSendResponse(err, res) {
    // Manage unhandledException and unhandledRejection
    const isResponseError = res !== undefined;
    if (!isResponseError) {
        if (err.hasOwnProperty("promise")) {
            // TODO handle unhandled promise here
            await err.promise.catch((val) => logger_1.logger.error(val));
        }
        // TODO restart process(pm2) or exit
        // TODO close db connection on exit
        process.exit(1);
    }
    // Manage trusted errors
    const { statusCode, jsonResponse } = trustedErrorManagement(err);
    return res.status(statusCode).json(jsonResponse);
}
const trustedErrorManagement = (err) => {
    let customErrorResponse = {
        // default values
        statusCode: err.statusCode || http_status_codes_1.StatusCodes.INTERNAL_SERVER_ERROR,
        msg: err.message || "Something went wrong, please try again later.",
    };
    // Authentication error (Passport JWT)
    if (err.message === "No auth token") {
        customErrorResponse.msg = "Token error: no token provided";
        customErrorResponse.statusCode = http_status_codes_1.StatusCodes.UNAUTHORIZED;
    }
    if (err.name === "JsonWebTokenError") {
        customErrorResponse.msg = "Token error: " + err.message;
        customErrorResponse.statusCode = http_status_codes_1.StatusCodes.UNAUTHORIZED;
    }
    else if (err.name === "TokenExpiredError") {
        customErrorResponse.msg = `Token expired at: ${err.expiredAt}`;
        customErrorResponse.statusCode = http_status_codes_1.StatusCodes.UNAUTHORIZED;
    }
    // CASL Forbidden error
    if (err.name === "ForbiddenError") {
        customErrorResponse.msg = `You don't have the right to perform an ${err.action} action on this ${err.subjectType} ${err.field ? err.field : ""} ressource`;
        customErrorResponse.statusCode = http_status_codes_1.StatusCodes.FORBIDDEN;
    }
    // Check for duplicate/already use value in collection
    if (err.code && err.code === 11000) {
        customErrorResponse.msg = `${Object.keys(err.keyValue)} field: '${Object.values(err.keyValue)}' is already taken, please provide another value.`;
        customErrorResponse.statusCode = http_status_codes_1.StatusCodes.BAD_REQUEST;
    }
    // handle mongoose schema validation errors
    if (err.name === "ValidationError") {
        // Here we transform the errors object cathed to a string with each errors message
        customErrorResponse.msg = Object.values(err.errors)
            .map((item) => item.message)
            .join(", ");
        customErrorResponse.statusCode = http_status_codes_1.StatusCodes.BAD_REQUEST;
    }
    // Cast errors
    if (err.name === "CastError") {
        customErrorResponse.msg = `Invalid ${err.kind}: ` + err.value;
        customErrorResponse.statusCode = http_status_codes_1.StatusCodes.BAD_REQUEST;
    }
    // We get the stack from the error when in development mode to display it
    const stack = process.env.NODE_ENV !== "production" ? err.stack : null;
    const jsonResponse = { success: false, msg: customErrorResponse.msg, stack };
    const statusCode = customErrorResponse.statusCode;
    return { statusCode, jsonResponse };
};
exports.default = crashIfUntrustedErrorOrSendResponse;
