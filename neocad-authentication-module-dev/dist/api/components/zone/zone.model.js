"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const mongoose_id_validator_1 = __importDefault(require("mongoose-id-validator"));
const mongoose_autopopulate_1 = __importDefault(require("mongoose-autopopulate"));
// ===== Zone schema  ===== //
const ZoneSchema = new mongoose_1.Schema({
    project_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Project",
        //required: [true, "A zone must be affiliate with a project"],
    },
    name: {
        type: String,
        required: [true, "Please provide a name for the zone"],
        default: null,
    },
    level: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Level",
        default: null,
        autopopulate: true,
    },
    // TODO add accessible_by field ?
    zone_access_description: {
        type: String,
        default: null,
    },
});
// Schema plugins
ZoneSchema.plugin(mongoose_id_validator_1.default);
ZoneSchema.plugin(mongoose_autopopulate_1.default);
const Zone = (0, mongoose_1.model)("Zone", ZoneSchema);
exports.default = Zone;
