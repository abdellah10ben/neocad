"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
// ===== Team schema  ===== //
const TeamSchema = new mongoose_1.Schema({
    // Team name
    name: {
        type: String,
        required: [true, "Please provide a name for the team"],
        default: "Team sample",
    },
    // project_id ???
}, { timestamps: true });
const Team = (0, mongoose_1.model)("Team", TeamSchema);
exports.default = Team;
