"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const mongoose_id_validator_1 = __importDefault(require("mongoose-id-validator"));
const mongoose_autopopulate_1 = __importDefault(require("mongoose-autopopulate"));
const SheetFile = (0, mongoose_1.model)("SheetFile", new mongoose_1.Schema({}, { strict: false }), "sheets.files");
// ===== Sheet schema  ===== //
const SheetSchema = new mongoose_1.Schema(
/* Sheet information (to be completed) */
{
    name: {
        type: String,
        required: [true, "Please provide a name for the sheet"],
    },
    plan_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Plan",
        //required: [true, "plan_id is required"],
        default: null,
    },
    file_url: {
        type: String,
        required: [true, "sheet_url is required"],
    },
    file_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "SheetFile",
        required: [true, "file_id is required"],
    },
    upload_by: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        default: null,
    },
    is_current_sheet: {
        type: Boolean,
        default: false,
    },
    is_readonly: {
        type: Boolean,
        default: false,
    },
    is_multipage: {
        type: Boolean,
        default: false,
    },
    page_count: {
        type: Number,
        default: 1,
    },
    version: {
        type: Number,
        default: 1,
    },
    version_date: {
        type: Date,
        default: null,
    },
    last_editor_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        default: null,
    },
}, { timestamps: true });
// Schema plugins
SheetSchema.plugin(mongoose_id_validator_1.default);
SheetSchema.plugin(mongoose_autopopulate_1.default);
const Sheet = (0, mongoose_1.model)("Sheet", SheetSchema);
// TODO use pre(save) to update version number
exports.default = Sheet;
