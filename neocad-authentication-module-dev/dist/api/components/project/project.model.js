"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const mongoose_id_validator_1 = __importDefault(require("mongoose-id-validator"));
const mongoose_autopopulate_1 = __importDefault(require("mongoose-autopopulate"));
const RegulationsSchema = new mongoose_1.Schema({
    horaires: {
        type: String,
        default: "1h",
    },
    noise_level: {
        type: Number,
        default: 0,
    },
});
// ===== Project schema  ===== //
const ProjectSchema = new mongoose_1.Schema({
    // Project basic data (to be completed)
    name: {
        type: String,
        required: [true, "Please provide a name"],
        unique: true,
        trim: true,
    },
    address: {
        type: String,
        default: null,
    },
    description: {
        type: String,
        default: null,
    },
    // Project image
    project_image: {
        type: String,
        default: null,
    },
    // Chantier type id. (Linked with a ProjectType Schema)
    type: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "ProjectType",
        default: null,
    },
    // Project creator
    created_by: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        default: null,
    },
    // creation date of the project
    created_at: {
        type: Date,
        default: null,
    },
    // Project admin
    project_admin: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        default: null,
    },
    // Array of id of the participant users of the chantier/project
    participant_users: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "User",
            autopopulate: { maxDepth: 1 },
        },
    ],
    // Array of id of the participant companies of the chantier/project
    participant_companies: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "Company",
            autopopulate: { maxDepth: 2 },
        },
    ],
    // Date of the start of the chantier/project
    start_date: {
        type: Date,
        //required: [true, "Please provide a start date for the construction site"],
        default: new Date("2022-01-01"),
    },
    // Estimated date of the end of the chantier/project
    end_date: {
        type: Date,
        //required: [true, "Please provide a estimated end date for the construction site"],
        default: new Date("2022-06-01"),
    },
    // Array of all the zones of the project/chantier
    zones: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "Zone",
        },
    ],
    // Id of a Regulation Schema that have several regulations related to the current project
    regulations: {
        type: RegulationsSchema,
    },
    current_phase: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Phase",
        default: null,
    },
    // Current status of the chantier/project
    status: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Status",
        default: null,
    },
    // date when the project has been deleted
    deleted_at: {
        type: Date,
        default: null,
    },
    // is the project archived
    is_archived: {
        type: Boolean,
        default: false,
    },
}, { timestamps: true });
// Schema plugins
ProjectSchema.plugin(mongoose_id_validator_1.default);
ProjectSchema.plugin(mongoose_autopopulate_1.default);
const Project = (0, mongoose_1.model)("Project", ProjectSchema);
exports.default = Project;
