"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthBusiness = void 0;
const http_status_codes_1 = require("http-status-codes");
const customAPIError_1 = __importDefault(require("../../../errors/customAPIError"));
const user_repository_1 = require("../user/user.repository");
const admin_repository_1 = require("../admin/admin.repository");
const auth_1 = require("../../../services/auth");
const utility_1 = require("../../../services/utility");
const refresh_token_repository_1 = require("../refresh-token/refresh-token.repository");
class AuthBusiness {
    userRepo = new user_repository_1.UserRepository();
    adminUserRepo = new admin_repository_1.AdminUserRepository();
    refreshTokenRepo = new refresh_token_repository_1.RefreshTokenRepository();
    authService = new auth_1.AuthService();
    constructor() { }
    /**
     * business logic for user login
     *
     * @param email
     * @param password
     * @param type
     * @returns user data and tokens
     */
    async signIn(email, password, type = "user") {
        // check fields are not empty
        if (!email || !password)
            throw new customAPIError_1.default("Please you must provide a email and password", http_status_codes_1.StatusCodes.BAD_REQUEST);
        let user = null;
        // let userTypeIdentifier = null;
        if (type === "admin") {
            user = await this.adminUserRepo.read({ email })?.select("password").exec();
            //userTypeIdentifier = "adminUserId";
        }
        else {
            user = await this.userRepo.read({ email })?.select("password").exec();
            //userTypeIdentifier = "userId";
        }
        if (!user)
            throw new customAPIError_1.default(`No user found with that email: ${email}`, http_status_codes_1.StatusCodes.NOT_FOUND);
        // compare password to check his validity
        const isPasswordValid = await utility_1.UtilityService.verifyPassword(password, user.password);
        if (!isPasswordValid)
            throw new customAPIError_1.default("The password is invalid", http_status_codes_1.StatusCodes.UNAUTHORIZED);
        // update user last_authentication_date
        user.last_authentication_date = new Date();
        await user.save();
        // generate an access token
        const tokenData = { userId: user._id };
        const token = this.authService.createToken(tokenData);
        /* // check if refresh token still in database before create it
        const alreadyIn = await this.refreshTokenRepo.read({ user: user._id })?.exec();
        if (alreadyIn)
            throw new CustomAPIError(
                "Refresh token still in database. This mean user still logged in or logout before retry",
                StatusCodes.BAD_REQUEST
            );
 */
        const refPath = type === "user" ? "User" : "AdminUser";
        // generate a refresh token
        const refreshToken = await this.refreshTokenRepo.createRefreshToken({ _id: user._id }, refPath);
        // data to be sent with the response
        const data = {
            _id: user._id,
            firstname: user.firstname,
            lastname: user.lastname,
            email: user.email,
            role: user.role,
            role_title: user.role_title,
            ...(user.project_role && { project_role: user.project_role }),
            access_token: token,
        };
        return { dataToReturn: data, refreshToken };
    }
    /**
     * business logic for refresh a token
     *
     * @param requestToken
     * @returns tokens
     */
    async refreshUserToken(requestToken) {
        if (!requestToken)
            throw new customAPIError_1.default("Refresh token not provided", http_status_codes_1.StatusCodes.FORBIDDEN);
        // we verify the refresh token
        const decoded = this.refreshTokenRepo.verifyRefreshToken(requestToken);
        // Check if refresh token is in database
        const refreshToken = await this.refreshTokenRepo.read({ token: requestToken })?.exec();
        if (!refreshToken) {
            return {
                access_token: null,
                refreshToken: null,
                err: "Refresh token is not in database!",
            };
        }
        // we verify if the token is not expired
        if (this.refreshTokenRepo.verifyExpiration(refreshToken)) {
            await this.refreshTokenRepo.deleteRefreshToken(refreshToken._id);
            return {
                access_token: null,
                refreshToken: null,
                err: "Refresh token has expired. Please make a new signin request",
            };
        }
        /* // get the user with the id decoded
        let user = null;
        //let userTypeIdentifier = null;
        if (decoded) {
            if (refreshToken.docModel === "User") {
                user = await this.userRepo.readById(decoded._id)?.select("_id").lean().exec();
                //userTypeIdentifier = "userId";
            } else {
                user = await this.adminUserRepo.readById(decoded._id)?.select("_id").lean().exec();
                //userTypeIdentifier = "adminUserId";
            }
        }
        if (!user) {
            throw new CustomAPIError("User not found", StatusCodes.NOT_FOUND);
        } */
        // generate an access token
        const tokenData = { userId: refreshToken.user };
        const newAccessToken = this.authService.createToken(tokenData);
        return { access_token: newAccessToken, refreshToken: refreshToken.token };
    }
    /**
     * business logic for logout a user
     *
     * @param user
     * @param token
     */
    async logout(user, token) {
        try {
            await this.refreshTokenRepo.read({ user })?.deleteMany();
        }
        catch (err) {
            throw new customAPIError_1.default(err.message, http_status_codes_1.StatusCodes.BAD_REQUEST);
        }
    }
    /**
     * logic to check if user has already logged in
     *
     * @param userId
     * @returns Boolean if user has already logged in
     */
    async getLastAuthentication(userId) {
        const user = await this.userRepo.readById(userId)?.exec();
        return user?.last_authentication_date ? true : false;
    }
    /**
     * logic to set user first password
     *
     * @param userId
     * @param password
     * @returns user data an tokens
     */
    async setUserFirstPassword(userId, password) {
        const user = await this.userRepo.readById(userId)?.exec();
        if (user) {
            // check if user has already been verified
            if (user.is_verified || user.last_authentication_date) {
                throw new customAPIError_1.default("User already verified", http_status_codes_1.StatusCodes.BAD_REQUEST);
            }
            // set user new password
            user.password = password;
            // set user last_authentication_date and is_verifed
            user.last_authentication_date = new Date();
            user.is_verified = true;
            const updatedUser = await user.save();
            // generate tokens
            const tokenData = { userId: user._id };
            const access_token = this.authService.createToken(tokenData);
            const refreshToken = await this.refreshTokenRepo.createRefreshToken({ _id: user._id }, "User");
            return { user, access_token, refreshToken };
        }
    }
}
exports.AuthBusiness = AuthBusiness;
