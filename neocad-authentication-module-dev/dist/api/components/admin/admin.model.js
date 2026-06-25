"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const mongoose_id_validator_1 = __importDefault(require("mongoose-id-validator"));
const mongoose_autopopulate_1 = __importDefault(require("mongoose-autopopulate"));
// ===== Admin User schema  ===== //
const AdminUserSchema = new mongoose_1.Schema({
    firstname: {
        type: String,
        required: [true, "Please provide a first name for the user"],
        minLength: [2, "The user first name should be at least 2 characters long"],
        trim: true,
    },
    lastname: {
        type: String,
        required: [true, "Please provide a last name for the user"],
        minLength: [2, "The user last name should be at least 2 characters long"],
        trim: true,
    },
    email: {
        type: String,
        unique: true,
        match: [
            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
            "Please provide a valid email",
        ],
        required: [true, "Please provide an email"],
    },
    password: {
        type: String,
        required: [true, "Please provide a password"],
        select: false,
    },
    role: { type: mongoose_1.Schema.Types.ObjectId, ref: "NeocadRole", autopopulate: { maxDepth: 1 } },
    role_title: {
        type: String,
        required: [true, "Please provide a role title"],
        enum: ["neocad_owner", "neocad_admin", "neocad_member"],
    },
    status: {
        type: String,
        enum: ["isActive", "isNotActive"],
        required: true,
        default: "isNotActive",
    },
    // check if user has been verified
    is_verified: {
        type: Boolean,
        default: false,
    },
    // Last time an user authenticate
    last_authentication_date: {
        type: Date,
        default: null,
    },
}, {
    timestamps: true,
    methods: {
        async comparePassword(passwordToCompare) {
            const isMatch = await bcryptjs_1.default.compare(passwordToCompare, this.password);
            return isMatch;
        },
    },
});
// Schema plugins
AdminUserSchema.plugin(mongoose_id_validator_1.default);
AdminUserSchema.plugin(mongoose_autopopulate_1.default);
AdminUserSchema.pre("save", async function (next) {
    // Check if the request modify/create the password.
    if (!this.isModified("password")) {
        next();
    }
    const salt = await bcryptjs_1.default.genSalt(10);
    this.password = await bcryptjs_1.default.hash(this.password, salt);
});
// ========== Model Methods ========== //
const AdminUser = (0, mongoose_1.model)("AdminUser", AdminUserSchema);
exports.default = AdminUser;
