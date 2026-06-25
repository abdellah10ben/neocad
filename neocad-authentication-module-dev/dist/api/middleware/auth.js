"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_codes_1 = require("http-status-codes");
const passport_1 = __importDefault(require("passport"));
const ability_1 = require("../../config/ability");
const currentUser_1 = require("../../config/currentUser");
const customAPIError_1 = __importDefault(require("../../errors/customAPIError"));
const adminAuthMiddleware = function (req, res, next) {
    passport_1.default.authenticate("client-jwt", function (err, user, info) {
        if (err)
            return next(err);
        if (!user) {
            if (info) {
                return next(info);
            }
            const authErr = new customAPIError_1.default("Authentication invalid", http_status_codes_1.StatusCodes.UNAUTHORIZED);
            next(authErr);
        }
        req.user = user;
        currentUser_1.CurrentUser.getInstance().setUser(user);
        currentUser_1.CurrentUser.getInstance().setAbility((0, ability_1.defineRulesFor)(user));
        next();
    })(req, res, next);
};
exports.default = adminAuthMiddleware;
