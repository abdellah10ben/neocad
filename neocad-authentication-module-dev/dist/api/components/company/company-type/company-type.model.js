"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
// ===== Company type schema ===== //
const CompanyTypeSchema = new mongoose_1.Schema({
    // name: defined the name of the type of company (e.g.: societe-mere, societe-externe, etc.)
    name: {
        type: String,
        required: [true, "Please provide a name for the company type field"],
        minLength: [2, "The company type name should be at least 2 characters long"],
        unique: true,
        trim: true,
    },
});
const CompanyType = (0, mongoose_1.model)("CompanyType", CompanyTypeSchema);
exports.default = CompanyType;
