import { model, Schema } from "mongoose";

export interface IRole {
	name: string;
	description?: string;
	position: number;
}

// ===== Global Role schema  ===== //
const RoleSchema = new Schema<IRole>({
	// name: defined the name of the role type
	name: {
		type: String,
		required: [true, "Please provide a name for the role field"],
		unique: true,
		enum: ["account_owner", "account_admin", "account_member", "account_guest"],
	},
	description: {
		type: String,
		default: null,
	},
	position: {
		type: Number,
		min: 1,
		max: 4,
	},
});

const Role = model("Role", RoleSchema);

export default Role;
