"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const mongoose_id_validator_1 = __importDefault(require("mongoose-id-validator"));
const mongoose_autopopulate_1 = __importDefault(require("mongoose-autopopulate"));
// ===== Mission schema  ===== //
const MissionSchema = new mongoose_1.Schema({
    // mission name
    name: {
        type: String,
        required: [true, "Please provide a name for the mission"],
        trim: true,
    },
    // mission description
    description: {
        type: String,
        default: null,
    },
    // mission's creator
    created_by: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        default: null,
    },
    // manager of the mission
    mission_manager: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        default: null,
        autopopulate: { maxDepth: 1 },
    },
    assigned_to_companies: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "Company",
            default: null,
            autopopulate: { maxDepth: 1, select: "_id name" },
        },
    ],
    assigned_to_users: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "User",
            default: null,
            autopopulate: { maxDepth: 1, select: "_id firstname lastname email" },
        },
    ],
    project_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Project",
        required: [true, "project_id is required"],
    },
    mission_category: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "MissionCategory",
        default: null,
    },
    zone: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Zone",
        //required: [true, "zone is required"],
        autopopulate: { maxDepth: 1 },
        default: null,
    },
    level: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Level",
        //required: [true, "level is required"],
        autopopulate: { maxDepth: 1 },
        default: null,
    },
    phase_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Phase",
        default: null,
        autopopulate: { maxDepth: 1 },
    },
    // Date of the start of the mission
    start_date: {
        type: Date,
        //required: [true, "Please provide a start date for the mission"],
        default: new Date("2022-01-01"),
    },
    // Date of the end of the mission
    end_date: {
        type: Date,
        //required: [true, "Please provide a estimated end date for the mission"],
        default: new Date("2022-06-01"),
    },
    // if the mission is completed or not (when all mission's tasks are completed)
    is_completed: {
        type: Boolean,
        default: false,
    },
    // if the mission is late
    is_overdue: {
        type: Boolean,
        default: false,
    },
    priority_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Priority",
        autopopulate: { maxDepth: 1 },
    },
    // Current status of the mission
    status_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Status",
        default: null,
    },
    progress: {
        type: Number,
        min: 0,
        max: 100,
    },
    deleted_at: {
        type: Date,
        default: null,
    },
    is_archived: {
        type: Boolean,
        default: false,
    },
}, { timestamps: true });
// Schema plugins
MissionSchema.plugin(mongoose_id_validator_1.default);
MissionSchema.plugin(mongoose_autopopulate_1.default);
const Mission = (0, mongoose_1.model)("Mission", MissionSchema);
exports.default = Mission;
