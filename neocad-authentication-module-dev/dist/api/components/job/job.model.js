"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
// ===== Job schema  ===== //
const JobSchema = new mongoose_1.Schema({
    // name: defined the name of the job (ex: directeur, peintre, macon, etc..)
    name: {
        type: String,
        required: [true, "Please provide a name for the field"],
        minLength: [2, "The job name should be at least 2 characters long"],
        trim: true,
        unique: true,
    },
});
const Job = (0, mongoose_1.model)("Job", JobSchema);
exports.default = Job;
