"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JwtStrategy = void 0;
const passport_1 = require("passport");
const passport_jwt_1 = require("passport-jwt");
const http_status_codes_1 = require("http-status-codes");
const customAPIError_1 = __importDefault(require("../../../errors/customAPIError"));
const user_repository_1 = require("../../../api/components/user/user.repository");
const admin_repository_1 = require("../../../api/components/admin/admin.repository");
class JwtStrategy {
    userRepo = new user_repository_1.UserRepository();
    adminUserRepo = new admin_repository_1.AdminUserRepository();
    strategyOptions;
    _strategy;
    defaultStrategy;
    constructor(strategyOptions, defaultStrategy) {
        this.strategyOptions = strategyOptions;
        this.defaultStrategy = defaultStrategy;
        this._strategy = new passport_jwt_1.Strategy(this.strategyOptions, this.verify);
    }
    /**
     * Get strategy
     *
     * @returns Passport JWT Strategy
     */
    get strategy() {
        return this._strategy;
    }
    /**
     * Verify the payload from the decoded JWT token
     *
     * @param payload JWT payload
     * @param done call next middleware
     * @returns
     */
    async verify(payload, done) {
        try {
            let user = null;
            if (this.defaultStrategy === "client-jwt") {
                user = await this.userRepo.read({ _id: payload.userId })?.select("-password").exec();
            }
            else if (this.defaultStrategy === "admin-jwt") {
                user = await this.adminUserRepo.read({ _id: payload.userId })?.select("-password").exec();
                console.log(user);
            }
            if (!user) {
                return done(null, false);
            }
            return done(null, user);
        }
        catch (err) {
            return done(err, false);
        }
    }
    /**
     * Middleware for checking if user is correctly authenticated
     *
     * @param req
     * @param res
     * @param next
     */
    isAuthenticated(req, res, next) {
        (0, passport_1.authenticate)(this.defaultStrategy, (err, user, info) => {
            if (err)
                return next(err);
            if (!user) {
                if (info) {
                    const authErr = new customAPIError_1.default(info.message, http_status_codes_1.StatusCodes.UNAUTHORIZED);
                    return next(authErr);
                    //return next(info);
                }
                const authErr = new customAPIError_1.default("Authentication invalid", http_status_codes_1.StatusCodes.UNAUTHORIZED);
                return next(authErr);
            }
            req.user = user;
            return next();
        })(req, res, next);
    }
}
exports.JwtStrategy = JwtStrategy;
