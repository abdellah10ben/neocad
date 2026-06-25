"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
// ===== ProjectRole schema  ===== //
const ProjectRoleSchema = new mongoose_1.Schema({
    // name: defined the name of the project role
    name: {
        type: String,
        required: [true, "Please provide a name for the role field"],
        unique: true,
        enum: ["admin", "editor", "user", "client"],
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
    // project_id ???
});
const ProjectRole = (0, mongoose_1.model)("ProjectRole", ProjectRoleSchema);
exports.default = ProjectRole;
