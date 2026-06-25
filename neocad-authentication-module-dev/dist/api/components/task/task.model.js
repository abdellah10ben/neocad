"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const mongoose_id_validator_1 = __importDefault(require("mongoose-id-validator"));
const mongoose_autopopulate_1 = __importDefault(require("mongoose-autopopulate"));
// ===== TaskCheck schema  ===== //
const TaskCheckSchema = new mongoose_1.Schema({
    created_by: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        default: null,
        required: [true, "created_by is required"],
        autopopulate: { maxDepth: 1, select: "_id firstname lastname email" },
    },
    description: {
        type: String,
        default: "Check for task",
    },
    is_checked: {
        type: Boolean,
        default: false,
    },
});
// ===== Task schema  ===== //
const TaskSchema = new mongoose_1.Schema({
    // task name
    name: {
        type: String,
        //required: [true, "Please provide a name for the task"],
        default: "Task Sample",
        trim: true,
    },
    // task description
    description: {
        type: String,
        default: null,
    },
    mission_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Mission",
        required: [true, "mission_id is required"],
        autopopulate: { maxDepth: 1, select: "_id  name project_id" },
    },
    created_by: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        default: null,
        autopopulate: { maxDepth: 1, select: "_id  firstname lastname" },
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
            autopopulate: { maxDepth: 1, selesct: "_id firstname lastname email" },
        },
    ],
    related_tasks: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "Task",
            autopopulate: { maxDepth: 2 },
        },
    ],
    parent_task: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Task",
        default: null,
        autopopulate: { maxDepth: 1 },
    },
    task_category: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "TaskCategory",
        default: null,
    },
    tags: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "Tags",
            autopopulate: { maxDepth: 1 },
        },
    ],
    // Array of self check points that can be added to support the task
    task_checks: {
        type: [
            {
                type: TaskCheckSchema,
            },
        ],
        validate: [(val) => val.length <= 10, "You can't have more than 10 task checks"],
    },
    // Plan id (Linked with a Plan Schema)
    plan: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Plan",
        default: null,
    },
    // Array of id of files. (Linked with a Document Schema)
    files: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "Document",
        },
    ],
    // Array of id of forms. (Linked with a Form Schema)
    forms: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "Form",
        },
    ],
    // Array of id of medias. (Linked with a Media Schema)
    medias: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "Media",
        },
    ],
    zone: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Zone",
        autopopulate: { maxDepth: 1 },
        default: null,
    },
    level: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Level",
        autopopulate: { maxDepth: 1 },
        default: null,
    },
    // Date of the start of the task
    start_date: {
        type: Date,
        //required: [true, "Please provide a start date for the task"],
        default: new Date("2022-01-01"),
    },
    //  Date of the end of the task
    end_date: {
        type: Date,
        //required: [true, "Please provide a estimated end date for the task"],
        default: new Date("2022-06-01"),
    },
    // if the task is completed or not
    is_completed: {
        type: Boolean,
        default: false,
    },
    // if the task has been validated
    is_validated: {
        type: Boolean,
        default: false,
    },
    // store the user who validated the task
    validated_by: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        default: null,
        autopopulate: { maxDepth: 1, select: "_id  firstname lastname email" },
    },
    priority_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Priority",
        default: null,
        autopopulate: { maxDepth: 1, select: "_id  position" },
    },
    // Current status of the task
    status_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Status",
        default: null,
    },
    // Positions on the plan
    position_x: {
        type: Number,
        default: null,
    },
    position_y: {
        type: Number,
        default: null,
    },
}, { timestamps: true });
// Schema plugins
TaskSchema.plugin(mongoose_id_validator_1.default);
TaskSchema.plugin(mongoose_autopopulate_1.default);
const Task = (0, mongoose_1.model)("Task", TaskSchema);
exports.default = Task;
