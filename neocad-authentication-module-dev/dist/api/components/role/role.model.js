"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
// ===== Global Role schema  ===== //
const RoleSchema = new mongoose_1.Schema({
    // name: defined the name of the role type
    name: {
        type: String,
        required: [true, "Please provide a name for the role field"],
        unique: true,
        enum: ["account_owner", "account_admin", "account_member", "account_guest"],
    },
    description: {
        type: String,
        default: null,
    },
    position: {
        type: Number,
        min: 1,
        max: 4,
    },
});
const Role = (0, mongoose_1.model)("Role", RoleSchema);
exports.default = Role;
