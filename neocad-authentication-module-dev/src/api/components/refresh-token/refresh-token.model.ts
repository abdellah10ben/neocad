import { sign } from "jsonwebtoken";
import { model, Schema, Types } from "mongoose";
import mongooseIdValidator from "mongoose-id-validator";

export interface IRefreshToken {
	token: string;
	user: Types.ObjectId;
	docModel: string;
	expiryDate: Date;
}

// ===== RefreshToken schema  ===== //
const RefreshTokenSchema = new Schema<IRefreshToken>({
	token: String,
	user: {
		type: Schema.Types.ObjectId,
		refPath: "docModel",
		required: true,
	},
	docModel: {
		type: String,
		required: true,
		enum: ["User", "AdminUser"],
	},
	expiryDate: Date,
});

// Schema plugins
RefreshTokenSchema.plugin(mongooseIdValidator);

const RefreshToken = model("RefreshToken", RefreshTokenSchema);

export default RefreshToken;
