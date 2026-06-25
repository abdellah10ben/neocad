"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerAppErrorMiddleware = exports.registerAppMiddleware = void 0;
const express_1 = __importDefault(require("express"));
const helmet_1 = __importDefault(require("helmet"));
const cors_1 = __importDefault(require("cors"));
const morgan_1 = __importDefault(require("morgan"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const http_status_codes_1 = require("http-status-codes");
const customAPIError_1 = __importDefault(require("../../errors/customAPIError"));
const ErrorHandler_1 = __importDefault(require("../../errors/ErrorHandler"));
require("../../services/passport");
const passport_1 = __importDefault(require("passport"));
/**
 * Init app level middlewares
 *
 * @param app
 */
function registerAppMiddleware(app) {
    if (process.env.NODE_ENV === "development")
        app.use((0, morgan_1.default)("tiny"));
    app.use((0, helmet_1.default)({
        crossOriginResourcePolicy: false,
    }));
    app.use((0, cors_1.default)({ credentials: true, origin: ["http://localhost:3000", "http://localhost:3001"] }));
    app.use(express_1.default.urlencoded({ extended: true }));
    app.use(express_1.default.json());
    app.use((0, cookie_parser_1.default)());
    // setup passport strategies
    app.use(passport_1.default.initialize());
}
exports.registerAppMiddleware = registerAppMiddleware;
/**
 * Init express custom error handler
 *
 * @param app
 */
function registerAppErrorMiddleware(app) {
    process.on("uncaughtException", async (error, origin) => {
        const errObj = {
            origin,
            msg: error.message,
            stack: error.stack,
        };
        await new ErrorHandler_1.default().handlerError(errObj);
    });
    process.on("unhandledRejection", async (reason, promise) => {
        const errObj = {
            reason,
            promise,
        };
        await new ErrorHandler_1.default().handlerError(errObj);
    });
    // not found routes
    app.use((0, express_async_handler_1.default)(async (req, res, next) => {
        throw new customAPIError_1.default(`Not Found: ${req.method} - ${req.originalUrl}`, http_status_codes_1.StatusCodes.NOT_FOUND);
    }));
    // custom api error middleware
    app.use(async (err, req, res, next) => {
        await new ErrorHandler_1.default().handlerError(err, res);
    });
}
exports.registerAppErrorMiddleware = registerAppErrorMiddleware;
