"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const mongoose_id_validator_1 = __importDefault(require("mongoose-id-validator"));
const mongoose_autopopulate_1 = __importDefault(require("mongoose-autopopulate"));
// ===== Plan schema  ===== //
const PlanSchema = new mongoose_1.Schema(
/* Plan information (to be completed) */
{
    name: {
        type: String,
        required: [true, "Please provide a name for the plan"],
    },
    description: {
        type: String,
        default: null,
    },
    project_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Project",
        required: [true, "project_id is required"],
        default: null,
    },
    mission_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Mission",
        default: null,
    },
    plan_category: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "PlanCategory",
        default: null,
    },
    sheets: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "Sheet",
            default: null,
            autopopulate: { maxDepth: 1 },
        },
    ],
    active_sheet: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Sheet",
        default: null,
        autopopulate: { maxDepth: 1 },
    },
    upload_by: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        //required: [true, "upload_by is required"],
        default: null,
    },
    is_confirmed: {
        type: Boolean,
        default: false,
    },
    status: {
        type: String,
        enum: ["is_checking", "confirmed", "in_use"],
        default: "is_checking",
    },
    validate_by: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        default: null,
    },
    zone: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Zone",
        required: [true, "zone is required"],
        autopopulate: { maxDepth: 1 },
        default: null,
    },
    level: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Level",
        required: [true, "level is required"],
        autopopulate: { maxDepth: 1 },
        default: null,
    },
    is_archived: {
        type: Boolean,
        default: false,
    },
    deleted_at: {
        type: Date,
        default: null,
    },
}, { timestamps: true });
// Schema plugins
PlanSchema.plugin(mongoose_id_validator_1.default);
PlanSchema.plugin(mongoose_autopopulate_1.default);
const Plan = (0, mongoose_1.model)("Plan", PlanSchema);
exports.default = Plan;
