"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const mongoose_id_validator_1 = __importDefault(require("mongoose-id-validator"));
// ===== RefreshToken schema  ===== //
const RefreshTokenSchema = new mongoose_1.Schema({
    token: String,
    user: {
        type: mongoose_1.Schema.Types.ObjectId,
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
RefreshTokenSchema.plugin(mongoose_id_validator_1.default);
const RefreshToken = (0, mongoose_1.model)("RefreshToken", RefreshTokenSchema);
exports.default = RefreshToken;
