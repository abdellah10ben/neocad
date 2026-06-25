"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const mongoose_id_validator_1 = __importDefault(require("mongoose-id-validator"));
const mongoose_autopopulate_1 = __importDefault(require("mongoose-autopopulate"));
const mongoose_2 = require("@casl/mongoose");
// ===== User schema  ===== //
const UserSchema = new mongoose_1.Schema({
    /* Login and personal information (to be completed) */
    firstname: {
        type: String,
        // required: [true, "Please provide a name for the user"],
        minLength: [2, "The user name should be at least 2 characters long"],
    },
    lastname: {
        type: String,
        // required: [true, "Please provide a name for the user"],
        minLength: [2, "The user name should be at least 2 characters long"],
    },
    email: {
        type: String,
        unique: true,
        match: [
            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
            "Please provide a valid email",
        ],
        required: [true, "Please provide an email"],
    },
    password: {
        type: String,
        required: [true, "Please provide a password"],
        select: false,
    },
    /* role: defines the user’s role. Linked with the Role schema */
    role: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Role",
        default: null,
        autopopulate: { maxDepth: 1 },
    },
    role_title: {
        type: String,
        required: [true, "Please provide a role title"],
        enum: ["account_owner", "account_admin", "account_member", "account_guest"],
    },
    // role inside projects
    project_role: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "ProjectRole",
        default: null,
        autopopulate: { maxDepth: 1 },
    },
    project_role_title: {
        type: String,
        enum: ["admin", "editor", "user", "client"],
    },
    //TODO go back to older version of job as a table itself
    /* job: defined the job (by category) exercised by a user. Linked with the Job schema */
    /*job: {
        type: Schema.Types.ObjectId,
        ref: "Job",
        default: null,
        autopopulate: { maxDepth: 1 },
    },*/
    job: {
        type: String,
        minLength: [2, "The job should be at least 2 characters long"],
        default: null,
    },
    team: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Team",
        default: null,
    },
    /* access: id array that refer to the Module schema that lists the different application's modules. This field can be used to define user accesses */
    access: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "Module",
            autopopulate: { maxDepth: 1 },
        },
    ],
    /* status: defines the status of the user. May be useful for temporary workers (their status is defined as isNotActive once they have finished their intervention on the site for example) */
    status: {
        type: String,
        enum: ["isActive", "isNotActive"],
        required: true,
        default: "isNotActive",
    },
    // check if user has been verified
    is_verified: {
        type: Boolean,
        default: false,
    },
    // check if is a first time user connect
    is_first_connection: {
        type: Boolean,
        default: true,
    },
    // Last time a user authenticate
    last_authentication_date: {
        type: Date,
        default: null,
    },
    /* company: refers to the id of the parent company of this user. example (painter is dependent on a painting company) */
    company: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Company",
        default: null,
        autopopulate: { maxDepth: 1 },
    },
    /* Company where user collaborates_in  */
    collaborates_in: [
        {
            type: mongoose_1.Schema.Types.ObjectId,
            ref: "Company",
            autopopulate: { maxDepth: 1, select: "_id name" },
        },
    ],
}, {
    timestamps: true,
});
// Schema plugins
UserSchema.plugin(mongoose_id_validator_1.default);
UserSchema.plugin(mongoose_autopopulate_1.default);
UserSchema.plugin(mongoose_2.accessibleRecordsPlugin);
// Hash password before save or update it
UserSchema.pre("save", async function (next) {
    // Check if the request modify/create the password.
    if (!this.isModified("password")) {
        next();
    }
    const salt = await bcryptjs_1.default.genSalt(10);
    this.password = await bcryptjs_1.default.hash(this.password, salt);
    return next();
});
UserSchema.pre("insertMany", async function (next, docs) {
    try {
        await Promise.all(docs.map(async (doc) => {
            const salt = await bcryptjs_1.default.genSalt(10);
            doc.password = await bcryptjs_1.default.hash(doc.password, salt);
        }));
    }
    catch (error) {
        console.error(error);
    }
    finally {
        next();
    }
});
// ========== Model Methods ========== //
const User = (0, mongoose_1.model)("User", UserSchema);
exports.default = User;
