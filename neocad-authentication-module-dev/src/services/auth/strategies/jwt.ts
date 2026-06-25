import { NextFunction, Request, Response } from "express";
import passport, { authenticate } from "passport";
import { Strategy as Strategy_Jwt, StrategyOptions } from "passport-jwt";
import { StatusCodes } from "http-status-codes";

import CustomAPIError from "../../../errors/customAPIError";

import { UserRepository } from "../../../api/components/user/user.repository";
import { AdminUserRepository } from "../../../api/components/admin/admin.repository";

import { PassportStrategy } from "..";

export class JwtStrategy {
	protected readonly userRepo: UserRepository = new UserRepository();
	protected readonly adminUserRepo: AdminUserRepository = new AdminUserRepository();
	private strategyOptions: StrategyOptions;
	private _strategy: Strategy_Jwt;
	private defaultStrategy: PassportStrategy;

	constructor(strategyOptions: StrategyOptions, defaultStrategy: PassportStrategy) {
		this.strategyOptions = strategyOptions;
		this.defaultStrategy = defaultStrategy;

		this._strategy = new Strategy_Jwt(this.strategyOptions, this.verify);
	}

	/**
	 * Get strategy
	 *
	 * @returns Passport JWT Strategy
	 */
	public get strategy(): Strategy_Jwt {
		return this._strategy;
	}

	/**
	 * Verify the payload from the decoded JWT token
	 *
	 * @param payload JWT payload
	 * @param done call next middleware
	 * @returns
	 */
	private async verify(payload: any, done: any): Promise<void> {
		try {
			let user = null;
			if (this.defaultStrategy === "client-jwt") {
				user = await this.userRepo.read({ _id: payload.userId })?.select("-password").exec();
			} else if (this.defaultStrategy === "admin-jwt") {
				user = await this.adminUserRepo.read({ _id: payload.userId })?.select("-password").exec();
				console.log(user);
			}

			if (!user) {
				return done(null, false);
			}

			return done(null, user);
		} catch (err) {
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
	public isAuthenticated(req: Request, res: Response, next: NextFunction) {
		authenticate(this.defaultStrategy, (err, user: Express.User, info) => {
			if (err) return next(err);
			if (!user) {
				if (info) {
					const authErr = new CustomAPIError(info.message, StatusCodes.UNAUTHORIZED);
					return next(authErr);
					//return next(info);
				}

				const authErr = new CustomAPIError("Authentication invalid", StatusCodes.UNAUTHORIZED);
				return next(authErr);
			}
			req.user = user;
			return next();
		})(req, res, next);
	}
}
