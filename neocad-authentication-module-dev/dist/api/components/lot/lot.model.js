"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
// ===== Lot schema  ===== //
const LotSchema = new mongoose_1.Schema({
    // Lot name
    name: {
        type: String,
        required: [true, "Please provide a name for the lot"],
        unique: true,
        trim: true,
    },
    project_id: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Project",
        //required: [true, "project is required"],
        default: null,
    },
});
const Lot = (0, mongoose_1.model)("Lot", LotSchema);
exports.default = Lot;
