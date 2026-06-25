"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
// ===== Neocad role schema  ===== //
const NeocadRoleSchema = new mongoose_1.Schema({
    // name: defined the name of the role type
    name: {
        type: String,
        required: [true, "Please provide a name for the role field"],
        unique: true,
        enum: ["neocad_owner", "neocad_admin", "neocad_member"],
    },
    description: {
        type: String,
        default: null,
    },
    position: {
        type: Number,
        min: 1,
        max: 3,
    },
});
const NeocadRole = (0, mongoose_1.model)("NeocadRole", NeocadRoleSchema);
exports.default = NeocadRole;
