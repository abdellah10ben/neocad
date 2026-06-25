"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
// ===== PlanCategory schema  ===== //
const PlanCategorySchema = new mongoose_1.Schema(
/* PlanCategory information (to be completed) */
{
    name: {
        type: String,
        required: [true, "Please provide a name for the module"],
        unique: true,
    },
}, { timestamps: true });
const PlanCategory = (0, mongoose_1.model)("PlanCategory", PlanCategorySchema);
exports.default = PlanCategory;
