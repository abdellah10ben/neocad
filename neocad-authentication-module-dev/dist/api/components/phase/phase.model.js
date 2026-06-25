"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
// ===== Phase schema  ===== //
const PhaseSchema = new mongoose_1.Schema({
    // Phase name
    name: {
        type: String,
        required: [true, "Please provide a name for the phase"],
        unique: true,
        trim: true,
    },
});
const Phase = (0, mongoose_1.model)("Phase", PhaseSchema);
exports.default = Phase;
