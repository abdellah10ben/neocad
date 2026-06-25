"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const mongoose_id_validator_1 = __importDefault(require("mongoose-id-validator"));
// ===== DocumentCategory schema  ===== //
const DocumentCategorySchema = new mongoose_1.Schema(
/* DocumentCategory information (to be completed) */
{
    name: {
        type: String,
        required: [true, "Please provide a name for the DocumentCategory"],
    },
    project_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Project",
        default: null,
    },
}, { timestamps: true });
// Schema plugins
DocumentCategorySchema.plugin(mongoose_id_validator_1.default);
const DocumentCategory = (0, mongoose_1.model)("DocumentCategory", DocumentCategorySchema);
exports.default = DocumentCategory;
