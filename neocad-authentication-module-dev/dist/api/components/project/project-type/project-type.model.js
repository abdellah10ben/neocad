"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
// ===== Project schema  ===== //
const ProjectTypeSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: [true, "Please provide a name for the project type"],
        minLength: [2, "Please provide a minimum length of 2 characters for the project type"],
        unique: true,
    },
});
const ProjectType = (0, mongoose_1.model)("ProjectType", ProjectTypeSchema);
exports.default = ProjectType;
