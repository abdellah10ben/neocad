"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const mongoose_autopopulate_1 = __importDefault(require("mongoose-autopopulate"));
const mongoose_id_validator_1 = __importDefault(require("mongoose-id-validator"));
// ===== Prospect schema  ===== //
const ProspectSchema = new mongoose_1.Schema({
    // firstname: defined the first name of the prospect's contact
    firstname: {
        type: String,
        required: [true, "Please provide a first name for the field"],
        minLength: [2, "Firstname should be at least 2 characters long"],
        trim: true,
    },
    //lastname: defined the last name of the prospect's contact
    lastname: {
        type: String,
        required: [true, "Please provide a last name for the field"],
        minLength: [2, "Lastname should be at least 2 characters long"],
        trim: true,
    },
    //email: defined the email of the prospect's contact
    email: {
        type: String,
        unique: true,
        match: [
            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
            "Please provide a valid email",
        ],
        required: [true, "Please provide an email"],
    },
    //companyname: defined the name of the company of the prospect's contact
    companyname: {
        type: String,
        required: [true, "Please provide a name for the field"],
    },
    //phone: defined the phone number of the prospect's contact
    phone: {
        type: String,
    },
    //isActive: defined if the prospect is active or inactive
    isActive: {
        type: Boolean,
        default: true,
    },
    //modules: defined the modules the prospects is interested in and their access
    access: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "Module",
            required: [true, "Please choose at least one module"],
        },
    ],
}, { timestamps: true });
// Schema plugins
ProspectSchema.plugin(mongoose_id_validator_1.default);
ProspectSchema.plugin(mongoose_autopopulate_1.default);
const Prospect = (0, mongoose_1.model)("Prospect", ProspectSchema);
exports.default = Prospect;
