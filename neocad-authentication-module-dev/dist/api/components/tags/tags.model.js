"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
// ===== Tags schema  ===== //
const TagsSchema = new mongoose_1.Schema({
    // Tag name
    name: {
        type: String,
        required: [true, "Please provide a name for the tag"],
        default: "Tag sample",
    },
    color: {
        type: String,
        default: null,
    },
    // project_id ???
}, { timestamps: true });
const Tags = (0, mongoose_1.model)("Tags", TagsSchema);
exports.default = Tags;
