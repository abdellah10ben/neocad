import { StatusCodes } from "http-status-codes";
import CustomAPIError from "../../../errors/customAPIError";

import { UserRepository } from "../user/user.repository";
import { AdminUserRepository } from "../admin/admin.repository";

import { AuthService } from "../../../services/auth";
import { UtilityService } from "../../../services/utility";
import { RefreshTokenRepository } from "../refresh-token/refresh-token.repository";

export class AuthBusiness {
	private readonly userRepo: UserRepository = new UserRepository();
	private readonly adminUserRepo: AdminUserRepository = new AdminUserRepository();
	private readonly refreshTokenRepo: RefreshTokenRepository = new RefreshTokenRepository();
	private readonly authService: AuthService = new AuthService();

	constructor() {}

	/**
	 * business logic for user login
	 *
	 * @param email
	 * @param password
	 * @param type
	 * @returns user data and tokens
	 */
	async signIn(email: string, password: string, type = "user") {
		// check fields are not empty
		if (!email || !password)
			throw new CustomAPIError("Please you must provide a email and password", StatusCodes.BAD_REQUEST);

		let user = null;
		// let userTypeIdentifier = null;
		if (type === "admin") {
			user = await this.adminUserRepo.read({ email })?.select("password").exec();
			//userTypeIdentifier = "adminUserId";
		} else {
			user = await this.userRepo.read({ email })?.select("password").exec();
			//userTypeIdentifier = "userId";
		}
		if (!user) throw new CustomAPIError(`No user found with that email: ${email}`, StatusCodes.NOT_FOUND);

		// compare password to check his validity
		const isPasswordValid = await UtilityService.verifyPassword(password, user.password);
		if (!isPasswordValid) throw new CustomAPIError("The password is invalid", StatusCodes.UNAUTHORIZED);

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
	async refreshUserToken(requestToken: string) {
		if (!requestToken) throw new CustomAPIError("Refresh token not provided", StatusCodes.FORBIDDEN);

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
	async logout(user: string, token: string) {
		try {
			await this.refreshTokenRepo.read({ user })?.deleteMany();
		} catch (err: any) {
			throw new CustomAPIError(err.message, StatusCodes.BAD_REQUEST);
		}
	}

	/**
	 * logic to check if user has already logged in
	 *
	 * @param userId
	 * @returns Boolean if user has already logged in
	 */
	async getLastAuthentication(userId: string) {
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
	async setUserFirstPassword(userId: string, password: string) {
		const user = await this.userRepo.readById(userId)?.exec();

		if (user) {
			// check if user has already been verified
			if (user.is_verified || user.last_authentication_date) {
				throw new CustomAPIError("User already verified", StatusCodes.BAD_REQUEST);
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
