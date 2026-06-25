import { NextFunction, Request, Response } from "express";
import { validationResult } from "express-validator";
import { StatusCodes } from "http-status-codes";
import { sign, SignOptions } from "jsonwebtoken";
import { env } from "../../config/global";

export type PassportStrategy = "client-jwt" | "admin-jwt";

export class AuthService {
	private readonly jwtOptions: SignOptions = {
		expiresIn: env.JWT_LIFETIME,
	};

	/**
	 * Create a JWT with userId payload
	 *
	 * @param data contain only userId
	 * @returns token
	 */
	public createToken(data: object): string {
		return sign(data, env.JWT_SECRET as string, this.jwtOptions);
	}

	/**
	 * Validate request body with express-validator
	 *
	 * @param req
	 * @param res
	 * @param next
	 * @returns HTTP response or next()
	 */
	public validateRequest(req: Request, res: Response, next: NextFunction) {
		const errors = validationResult(req);

		if (!errors.isEmpty()) {
			//return res.status(StatusCodes.BAD_REQUEST).json({ error: errors.array() });
			const errMessageToSend = errors
				.array()
				.map((err) => err.msg)
				.join("; ");
			return res.status(StatusCodes.BAD_REQUEST).json({ success: false, msg: errMessageToSend });
		}

		return next();
	}
}
