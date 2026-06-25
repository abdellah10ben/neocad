"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const mongoose_autopopulate_1 = __importDefault(require("mongoose-autopopulate"));
const mongoose_id_validator_1 = __importDefault(require("mongoose-id-validator"));
// ===== Company schema  ===== //
const CompanySchema = new mongoose_1.Schema({
    /* company information (to be completed) */
    name: {
        type: String,
        required: [true, "Please provide a name"],
        trim: true,
    },
    siret: {
        type: String,
        required: [true, "Please provide a siret number"],
        //unique: true,
    },
    address: {
        type: String,
        default: null,
    },
    postal_code: {
        type: String,
        default: null,
    },
    /* company_type: defined the type of the company. Linked with the CompanyType schema */
    company_type: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "CompanyType",
        default: null,
        autopopulate: { maxDepth: 1 },
    },
    /* business_sector: defined the business sector of the company. */
    business_sector: {
        type: String,
        default: null,
    },
    /* access: id array that refer to the Module schema that lists the different application's modules.
    This field can be used to define enterprise accesses */
    access: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "Module",
            default: null,
            autopopulate: { maxDepth: 1 },
        },
    ],
    // administrator: defined the administrator of the company. He have all the permissions on the company
    administrator: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "User",
        default: null,
    },
    /* status: defines the status of the company. May be useful for temporary workers
    (their status is defined as isNotActive once they have finished their intervention on the site for example) */
    status: {
        type: String,
        enum: ["isActive", "isNotActive"],
        required: true,
        default: "isNotActive",
    },
    // check if the company has been validated with the SIRENE API
    has_been_validated: {
        type: Boolean,
        default: false,
    },
    // flag to know if company is valid from SIRENE API
    is_valid_company: {
        type: Boolean,
        default: false,
    },
    /* parent_company: refers to the id of the parent company of which this company is represented.
    Example (painting company is dependent on the parent company) */
    parent_company: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Company",
        default: null,
        autopopulate: { maxDepth: 1 },
    },
}, { timestamps: true });
// Schema plugins
CompanySchema.plugin(mongoose_id_validator_1.default);
CompanySchema.plugin(mongoose_autopopulate_1.default);
const Company = (0, mongoose_1.model)("Company", CompanySchema);
exports.default = Company;
