import { StatusCodes } from "http-status-codes";
import { sign, verify } from "jsonwebtoken";
import { Types } from "mongoose";
import { AbsRepository } from "../helper";
import RefreshToken, { IRefreshToken } from "./refresh-token.model";
import { env } from "../../../config/global";




import CustomAPIError from "../../../errors/customAPIError";

export interface IRefreshTokenPayload {
	_id: Types.ObjectId;
}

export class RefreshTokenRepository extends AbsRepository<IRefreshToken> {
	constructor() {
		super(RefreshToken);
	}

	async createRefreshToken(userData: any, refPath: string) {
		let expiredAt = new Date();

		expiredAt.setSeconds(expiredAt.getSeconds() + 604800); // 7 days

		let _token = sign(userData, env.JWT_SECRET as string, {
			expiresIn: env.JWT_LIFETIME,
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

	verifyRefreshToken(refreshToken: string): IRefreshTokenPayload | void {
		const decoded = verify(refreshToken, env.JWT_SECRET as string, (err, decoded) => {
			if (err) {
				throw new CustomAPIError("Refresh token error: " + err.message, StatusCodes.UNAUTHORIZED);
			} else {
				return decoded;
			}
		});
		return decoded;
	}

	verifyExpiration(token: IRefreshToken) {
		return token.expiryDate.getTime() < new Date().getTime();
	}

	async deleteRefreshToken(refreshTokenId: Types.ObjectId) {
		return await this.repo.findByIdAndRemove(refreshTokenId, { useFindAndModify: false }).exec();
	}
}
