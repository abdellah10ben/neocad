"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
// ===== Module schema  ===== //
const ModuleSchema = new mongoose_1.Schema(
/* Module information (to be completed) */
{
    name: {
        type: String,
        required: [true, "Please provide a name for the module"],
        unique: true,
    },
    description: {
        type: String,
        default: null,
    },
});
const Module = (0, mongoose_1.model)("Module", ModuleSchema);
exports.default = Module;
