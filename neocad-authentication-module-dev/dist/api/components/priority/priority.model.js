"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
// ===== Priority schema  ===== //
const PrioritySchema = new mongoose_1.Schema({
    // Priority name
    name: {
        type: String,
        required: [true, "Please provide a name for the Priority"],
        unique: true,
        trim: true,
    },
    position: {
        type: Number,
        min: 1,
        max: 5,
    },
});
const Priority = (0, mongoose_1.model)("Priority", PrioritySchema);
exports.default = Priority;
