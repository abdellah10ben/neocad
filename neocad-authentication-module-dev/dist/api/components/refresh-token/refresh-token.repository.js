"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RefreshTokenRepository = void 0;
const http_status_codes_1 = require("http-status-codes");
const jsonwebtoken_1 = require("jsonwebtoken");
const helper_1 = require("../helper");
const refresh_token_model_1 = __importDefault(require("./refresh-token.model"));
const customAPIError_1 = __importDefault(require("../../../errors/customAPIError"));
class RefreshTokenRepository extends helper_1.AbsRepository {
    constructor() {
        super(refresh_token_model_1.default);
    }
    async createRefreshToken(userData, refPath) {
        let expiredAt = new Date();
        expiredAt.setSeconds(expiredAt.getSeconds() + 604800); // 7 days
        let _token = (0, jsonwebtoken_1.sign)(userData, process.env.JWT_REFRESH_TOKEN_SECRET, {
            expiresIn: process.env.JWT_REFRESH_TOKEN_LIFETIME,
        });
        let _object = new this.repo({
            token: _token,
            user: userData._id,
            docModel: refPath,
            expiryDate: expiredAt.getTime(),
        });
        let refreshToken = await _object.save();
        return refreshToken.token;
    }
    verifyRefreshToken(refreshToken) {
        const decoded = (0, jsonwebtoken_1.verify)(refreshToken, process.env.JWT_REFRESH_TOKEN_SECRET, (err, decoded) => {
            if (err) {
                throw new customAPIError_1.default("Refresh token error: " + err.message, http_status_codes_1.StatusCodes.UNAUTHORIZED);
            }
            else {
                return decoded;
            }
        });
        return decoded;
    }
    verifyExpiration(token) {
        return token.expiryDate.getTime() < new Date().getTime();
    }
    async deleteRefreshToken(refreshTokenId) {
        return await this.repo.findByIdAndRemove(refreshTokenId, { useFindAndModify: false }).exec();
    }
}
exports.RefreshTokenRepository = RefreshTokenRepository;
