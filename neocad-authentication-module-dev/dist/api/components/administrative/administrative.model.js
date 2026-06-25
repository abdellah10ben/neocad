"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const mongoose_id_validator_1 = __importDefault(require("mongoose-id-validator"));
const mongoose_autopopulate_1 = __importDefault(require("mongoose-autopopulate"));
const AdministrativeFile = (0, mongoose_1.model)("AdministrativeFile", new mongoose_1.Schema({}, { strict: false }), "administrativedocuments.files");
// ===== AdministrativeDocument schema  ===== //
const AdministrativeDocumentSchema = new mongoose_1.Schema(
/* AdministrativeDocument information (to be completed) */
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
        ref: "AdministrativeFile",
        required: [true, "file_id is required"],
    },
    file_type: {
        type: String,
        enum: ["image", "pdf", "sheet", "dwg", "presentation", "other"],
    },
    document_category: {
        type: String,
        enum: ["acceuil", "QPE", "ethique", "other"],
    },
    upload_by: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        autopopulate: { maxDepth: 1, select: "_id firstname lastname email" },
        default: null,
    },
    last_updated_by: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        autopopulate: { maxDepth: 1, select: "_id firstname lastname email" },
        default: null,
    },
    emitter_user: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        autopopulate: { maxDepth: 1, select: "_id firstname lastname email" },
        default: null,
    },
    emitter_company: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Company",
        autopopulate: { maxDepth: 1, select: "_id name" },
        default: null,
    },
    receiver_user: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        autopopulate: { maxDepth: 1, select: "_id firstname lastname email" },
        default: null,
    },
    receiver_company: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Company",
        autopopulate: { maxDepth: 1, select: "_id name" },
        default: null,
    },
    required_signature: {
        type: Boolean,
        default: false,
    },
    is_signed: {
        type: Boolean,
        default: false,
    },
    project_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: [true, "project_id is required"],
        ref: "Project",
        default: null,
    },
}, { timestamps: true });
// Schema plugins
AdministrativeDocumentSchema.plugin(mongoose_id_validator_1.default);
AdministrativeDocumentSchema.plugin(mongoose_autopopulate_1.default);
const AdministrativeDocument = (0, mongoose_1.model)("AdministrativeDocument", AdministrativeDocumentSchema);
exports.default = AdministrativeDocument;
