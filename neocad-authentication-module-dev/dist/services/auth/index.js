"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const express_validator_1 = require("express-validator");
const http_status_codes_1 = require("http-status-codes");
const jsonwebtoken_1 = require("jsonwebtoken");
class AuthService {
    jwtOptions = {
        expiresIn: process.env.JWT_TOKEN_LIFETIME,
    };
    /**
     * Create a JWT with userId payload
     *
     * @param data contain only userId
     * @returns token
     */
    createToken(data) {
        return (0, jsonwebtoken_1.sign)(data, process.env.JWT_TOKEN_SECRET, this.jwtOptions);
    }
    /**
     * Validate request body with express-validator
     *
     * @param req
     * @param res
     * @param next
     * @returns HTTP response or next()
     */
    validateRequest(req, res, next) {
        const errors = (0, express_validator_1.validationResult)(req);
        if (!errors.isEmpty()) {
            //return res.status(StatusCodes.BAD_REQUEST).json({ error: errors.array() });
            const errMessageToSend = errors
                .array()
                .map((err) => err.msg)
                .join("; ");
            return res.status(http_status_codes_1.StatusCodes.BAD_REQUEST).json({ success: false, msg: errMessageToSend });
        }
        return next();
    }
}
exports.AuthService = AuthService;
