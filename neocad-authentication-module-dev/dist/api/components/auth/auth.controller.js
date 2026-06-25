"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const http_status_codes_1 = require("http-status-codes");
const user_business_1 = require("../user/user.business");
const auth_business_1 = require("./auth.business");
const validatePassword_1 = __importDefault(require("../../../validation/validatePassword"));
class AuthController {
    userBusiness = new user_business_1.UserBusiness();
    authBusiness = new auth_business_1.AuthBusiness();
    /**
     * Register a new user
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpRegister = async (req, res) => {
        // retrieve values from the request
        const { password } = req.body;
        (0, validatePassword_1.default)(password);
        // create a new user
        const createdUser = await this.userBusiness.addUser(req.body);
        return res
            .status(http_status_codes_1.StatusCodes.CREATED)
            .json({ success: true, results: createdUser, msg: "User successfully created!" });
    };
    /**
     * Login a user
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpLogin = async (req, res) => {
        const { email, password } = req.body;
        const { dataToReturn, refreshToken } = await this.authBusiness.signIn(email, password);
        return res
            .status(http_status_codes_1.StatusCodes.OK)
            .cookie("rjwt", refreshToken, { httpOnly: true })
            .json({ success: true, results: { ...dataToReturn, refreshToken } });
    };
    /**
     * Refresh the current logged in user token
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpRefreshToken = async (req, res) => {
        const requestToken = req.cookies.rjwt;
        const { access_token, refreshToken, err } = await this.authBusiness.refreshUserToken(requestToken);
        if (err) {
            return res
                .status(http_status_codes_1.StatusCodes.FORBIDDEN)
                .clearCookie("rjwt", { httpOnly: true })
                .json({ success: false, msg: err });
        }
        else {
            return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, access_token, refreshToken });
        }
    };
    /**
     * Login an neocad admin user
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpSignInAdmin = async (req, res) => {
        // retrieve values from the request
        const { email, password } = req.body;
        const { dataToReturn, refreshToken } = await this.authBusiness.signIn(email, password, "admin");
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: { ...dataToReturn, refreshToken } });
    };
    /**
     * Logout a user
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpLogout = async (req, res) => {
        const { user } = req.body;
        const token = req.cookies.rjwt;
        await this.authBusiness.logout(user, token);
        return res.status(http_status_codes_1.StatusCodes.OK).clearCookie("rjwt", { httpOnly: true }).json({ success: true });
    };
    /**
     * Get if user has already been authenticated
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetLastAuthentication = async (req, res) => {
        const { userId } = req.params;
        const lastAuthValue = await this.authBusiness.getLastAuthentication(userId);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: lastAuthValue });
    };
    /**
     * Set the first password for a user
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpSetFirstPassword = async (req, res) => {
        const { userId } = req.params;
        const { password } = req.body;
        (0, validatePassword_1.default)(password);
        const result = await this.authBusiness.setUserFirstPassword(userId, password);
        if (result) {
            const { user, access_token, refreshToken } = result;
            return res
                .status(http_status_codes_1.StatusCodes.OK)
                .cookie("rjwt", refreshToken, { httpOnly: true })
                .json({ success: true, user: user._id, access_token, refreshToken });
        }
        else {
            return res.status(http_status_codes_1.StatusCodes.BAD_REQUEST).json({ success: false, msg: "Impossible to set user first password" });
        }
    };
}
exports.AuthController = AuthController;
