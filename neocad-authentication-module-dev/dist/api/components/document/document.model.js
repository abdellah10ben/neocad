"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const mongoose_id_validator_1 = __importDefault(require("mongoose-id-validator"));
const mongoose_autopopulate_1 = __importDefault(require("mongoose-autopopulate"));
// ===== DocFile schema (file storing)  ===== //
const DocFile = (0, mongoose_1.model)("DocFile", new mongoose_1.Schema({}, { strict: false }), "documents.files");
// ===== DocumentVersion schema  ===== //
const DocumentVersionSchema = new mongoose_1.Schema({
    name: {
        type: String,
        default: null,
    },
    file_url: {
        type: String,
        required: [true, "file_url is required"],
    },
    file_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "DocFile",
        required: [true, "file_id is required"],
    },
    indice: { type: String, required: [true, "indice is required"] },
    emitter: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        autopopulate: { maxDepth: 2, select: "_id firstname lastname email company._id company.name" },
        default: null,
    },
    createdAt: {
        type: Date,
        required: [true, "createdAt is required"],
    },
});
// ===== DocumentFilters schema  ===== //
const DocumentFiltersSchema = new mongoose_1.Schema({
    emitter: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        autopopulate: { maxDepth: 1, select: "_id firstname lastname email company" },
        default: null,
    },
    document_category: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "DocumentCategory",
        autopopulate: { maxDepth: 1 },
        default: null,
    },
    lot: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Lot",
        //required: [true, "lot is required"],
        autopopulate: { maxDepth: 1 },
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
    phase: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Phase",
        //required: [true, "phase is required"],
        autopopulate: { maxDepth: 1 },
        default: null,
    },
    reference_number: {
        type: String,
        default: null,
    },
    teams: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "Team",
            autopopulate: { maxDepth: 1 },
            default: null,
        },
    ],
});
// ===== Document schema  ===== //
const DocumentSchema = new mongoose_1.Schema(
/* Document information (to be completed) */
{
    name: {
        type: String,
        required: [true, "Please provide a name for the Document"],
    },
    file_url: {
        type: String,
        required: [true, "file_url is required"],
    },
    file_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "DocFile",
        required: [true, "file_id is required"],
    },
    file_type: {
        type: String,
        enum: ["image", "pdf", "sheet", "dwg", "presentation", "other"],
    },
    indice: {
        type: String,
        default: "A",
    },
    versions: [
        {
            type: DocumentVersionSchema,
        },
    ],
    project_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: [true, "project_id is required"],
        ref: "Project",
        autopopulate: { maxDepth: 1, select: "_id name" },
        default: null,
    },
    mission_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Mission",
        default: null,
    },
    filters: {
        type: DocumentFiltersSchema,
        default: null,
    },
}, { timestamps: true });
// Schema plugins
DocumentSchema.plugin(mongoose_id_validator_1.default);
DocumentSchema.plugin(mongoose_autopopulate_1.default);
// Document Middlewares
// increment the reference_number for the new inserted document based on the last document
DocumentSchema.pre("save", async function (next) { });
const Document = (0, mongoose_1.model)("Document", DocumentSchema);
exports.default = Document;
