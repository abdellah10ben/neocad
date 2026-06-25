"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
// ===== Status schema  ===== //
const StatusSchema = new mongoose_1.Schema({
    // Status name
    name: {
        type: String,
        required: [true, "Please provide a name for the status"],
        trim: true,
    },
    type: {
        type: String,
        enum: ["project", "mission", "task", "form"],
        required: [true, "Please provide a type for the status"],
    },
});
const Status = (0, mongoose_1.model)("Status", StatusSchema);
exports.default = Status;
