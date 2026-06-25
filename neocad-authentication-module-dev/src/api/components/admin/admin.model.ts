import { Schema, Types, model, PopulatedDoc } from "mongoose";
import bcrypt from "bcryptjs";
import mongooseIdValidator from "mongoose-id-validator";
import autopopulate from "mongoose-autopopulate";
import { INeocadRole } from "../neocad-role/neocad-role.model";
import { IProjectRole } from "../project-role/project-role.model";

export interface IAdminUser {
	_id: Types.ObjectId;
	firstname: string;
	lastname: string;
	email: string;
	password: string;
	role: PopulatedDoc<INeocadRole>;
	role_title: string;
	project_role?: PopulatedDoc<IProjectRole>;
	status: string;
	is_verified: boolean;
	last_authentication_date: Date;
}

// ===== Admin User schema  ===== //
const AdminUserSchema = new Schema<IAdminUser>(
	{
		firstname: {
			type: String,
			required: [true, "Please provide a first name for the user"],
			minLength: [2, "The user first name should be at least 2 characters long"],
			trim: true,
		},
		lastname: {
			type: String,
			required: [true, "Please provide a last name for the user"],
			minLength: [2, "The user last name should be at least 2 characters long"],
			trim: true,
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
		role: { type: Schema.Types.ObjectId, ref: "NeocadRole", autopopulate: { maxDepth: 1 } },

		role_title: {
			type: String,
			required: [true, "Please provide a role title"],
			enum: ["neocad_owner", "neocad_admin", "neocad_member"],
		},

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
		// Last time an user authenticate
		last_authentication_date: {
			type: Date,
			default: null,
		},
	},
	{
		timestamps: true,
		methods: {
			async comparePassword(passwordToCompare: string): Promise<boolean> {
				const isMatch = await bcrypt.compare(passwordToCompare, this.password);
				return isMatch;
			},
		},
	}
);

// Schema plugins
AdminUserSchema.plugin(mongooseIdValidator);
AdminUserSchema.plugin(autopopulate);

AdminUserSchema.pre("save", async function (next) {
	// Check if the request modify/create the password.
	if (!this.isModified("password")) {
		next();
	}

	const salt = await bcrypt.genSalt(10);
	this.password = await bcrypt.hash(this.password, salt);
});

// ========== Model Methods ========== //

const AdminUser = model("AdminUser", AdminUserSchema);

export default AdminUser;
