"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const mongoose_id_validator_1 = __importDefault(require("mongoose-id-validator"));
const mongoose_autopopulate_1 = __importDefault(require("mongoose-autopopulate"));
// ===== StockageZone schema  ===== //
const StockageZoneSchema = new mongoose_1.Schema({
    project_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Project",
        required: [true, "A stockage-zone must be affiliate with a project"],
    },
    name: {
        type: String,
        required: [true, "Please provide a name for the stockage-zone"],
        default: null,
    },
    stocked_materials: [
        {
            type: String,
            default: null,
        },
    ],
    level: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Level",
        default: null,
        autopopulate: true,
    },
    stockage_zone_access_description: {
        type: String,
        default: null,
    },
});
// Schema plugins
StockageZoneSchema.plugin(mongoose_id_validator_1.default);
StockageZoneSchema.plugin(mongoose_autopopulate_1.default);
const StockageZone = (0, mongoose_1.model)("StockageZone", StockageZoneSchema);
exports.default = StockageZone;
