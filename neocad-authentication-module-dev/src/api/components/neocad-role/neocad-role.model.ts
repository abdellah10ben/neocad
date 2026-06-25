import { model, Schema } from "mongoose";

export interface INeocadRole {
	name: string;
	description?: string;
	position: number;
}

// ===== Neocad role schema  ===== //
const NeocadRoleSchema = new Schema<INeocadRole>({
	// name: defined the name of the role type
	name: {
		type: String,
		required: [true, "Please provide a name for the role field"],
		unique: true,
		enum: ["neocad_owner", "neocad_admin", "neocad_member"],
	},
	description: {
		type: String,
		default: null,
	},
	position: {
		type: Number,
		min: 1,
		max: 3,
	},
});

const NeocadRole = model("NeocadRole", NeocadRoleSchema);

export default NeocadRole;
