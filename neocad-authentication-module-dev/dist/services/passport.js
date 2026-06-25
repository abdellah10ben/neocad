"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const passport_1 = __importDefault(require("passport"));
const passport_jwt_1 = require("passport-jwt");
const admin_repository_1 = require("../api/components/admin/admin.repository");
const user_repository_1 = require("../api/components/user/user.repository");
const options = {
    jwtFromRequest: passport_jwt_1.ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: process.env.JWT_TOKEN_SECRET,
};
passport_1.default.use("client-jwt", new passport_jwt_1.Strategy(options, async (payload, done) => {
    try {
        const user = await new user_repository_1.UserRepository().read({ _id: payload.userId })?.select("-password").exec();
        if (!user) {
            return done(null, false);
        }
        return done(null, user);
    }
    catch (err) {
        return done(err, false);
    }
}));
passport_1.default.use("admin-jwt", new passport_jwt_1.Strategy(options, async (payload, done) => {
    try {
        const user = await new admin_repository_1.AdminUserRepository().read({ _id: payload.userId })?.select("-password").exec();
        if (!user) {
            return done(null, false);
        }
        return done(null, user);
    }
    catch (err) {
        return done(err, false);
    }
}));
exports.default = passport_1.default;
