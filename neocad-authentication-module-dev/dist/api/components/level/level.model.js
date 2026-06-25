"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const mongoose_id_validator_1 = __importDefault(require("mongoose-id-validator"));
// ===== Level schema  ===== //
const LevelSchema = new mongoose_1.Schema({
    project_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Project",
        //required: [true, "A level must be affiliate with a project"],
    },
    name: {
        type: String,
        required: [true, "A level must have a number"],
        max: [100, "A level number must be less than 100"],
    },
});
// Schema plugins
LevelSchema.plugin(mongoose_id_validator_1.default);
const Level = (0, mongoose_1.model)("Level", LevelSchema);
exports.default = Level;
