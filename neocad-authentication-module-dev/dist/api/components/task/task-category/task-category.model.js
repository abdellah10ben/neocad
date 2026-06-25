"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const mongoose_id_validator_1 = __importDefault(require("mongoose-id-validator"));
const mongoose_autopopulate_1 = __importDefault(require("mongoose-autopopulate"));
// ===== TaskCategory schema  ===== //
const TaskCategorySchema = new mongoose_1.Schema({
    // task category name
    name: {
        type: String,
        required: [true, "Please provide a name for the task category"],
        unique: true,
        trim: true,
    },
    project_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Project",
        required: [true, "project_id is required"],
    },
});
TaskCategorySchema.plugin(mongoose_id_validator_1.default);
TaskCategorySchema.plugin(mongoose_autopopulate_1.default);
const TaskCategory = (0, mongoose_1.model)("TaskCategory", TaskCategorySchema);
exports.default = TaskCategory;
