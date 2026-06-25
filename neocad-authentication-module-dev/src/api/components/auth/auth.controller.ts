import { Handler } from "express";
import { StatusCodes } from "http-status-codes";

import { UserBusiness } from "../user/user.business";
import { AuthBusiness } from "./auth.business";

import validatePassword from "../../../validation/validatePassword";

export class AuthController {
	private readonly userBusiness: UserBusiness = new UserBusiness();
	private readonly authBusiness: AuthBusiness = new AuthBusiness();

	/**
	 * Register a new user
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpRegister: Handler = async (req, res) => {
		// retrieve values from the request
		const { password } = req.body;
		validatePassword(password);

		// create a new user
		const createdUser = await this.userBusiness.addUser(req.body);

		return res
			.status(StatusCodes.CREATED)
			.json({ success: true, results: createdUser, msg: "User successfully created!" });
	};

	/**
	 * Login a user
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpLogin: Handler = async (req, res) => {
		const { email, password } = req.body;

		const { dataToReturn, refreshToken } = await this.authBusiness.signIn(email, password);

		return res
			.status(StatusCodes.OK)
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
	httpRefreshToken: Handler = async (req, res) => {
		const requestToken = req.cookies.rjwt;

		const { access_token, refreshToken, err } = await this.authBusiness.refreshUserToken(requestToken);

		if (err) {
			return res
				.status(StatusCodes.FORBIDDEN)
				.clearCookie("rjwt", { httpOnly: true })
				.json({ success: false, msg: err });
		} else {
			return res.status(StatusCodes.OK).json({ success: true, access_token, refreshToken });
		}
	};

	/**
	 * Login an neocad admin user
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpSignInAdmin: Handler = async (req, res) => {
		// retrieve values from the request
		const { email, password } = req.body;

		const { dataToReturn, refreshToken } = await this.authBusiness.signIn(email, password, "admin");

		return res.status(StatusCodes.OK).json({ success: true, results: { ...dataToReturn, refreshToken } });
	};

	/**
	 * Logout a user
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpLogout: Handler = async (req, res) => {
		const { user } = req.body;
		const token = req.cookies.rjwt;

		await this.authBusiness.logout(user, token);

		return res.status(StatusCodes.OK).clearCookie("rjwt", { httpOnly: true }).json({ success: true });
	};

	/**
	 * Get if user has already been authenticated
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetLastAuthentication: Handler = async (req, res) => {
		const { userId } = req.params;

		const lastAuthValue = await this.authBusiness.getLastAuthentication(userId);

		return res.status(StatusCodes.OK).json({ success: lastAuthValue });
	};

	/**
	 * Set the first password for a user
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpSetFirstPassword: Handler = async (req, res) => {
		const { userId } = req.params;
		const { password } = req.body;

		validatePassword(password);

		const result = await this.authBusiness.setUserFirstPassword(userId, password);

		if (result) {
			const { user, access_token, refreshToken } = result;
			return res
				.status(StatusCodes.OK)
				.cookie("rjwt", refreshToken, { httpOnly: true })
				.json({ success: true, user: user._id, access_token, refreshToken });
		} else {
			return res.status(StatusCodes.BAD_REQUEST).json({ success: false, msg: "Impossible to set user first password" });
		}
	};
}
