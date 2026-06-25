import { model, Schema } from "mongoose";

export interface IProjectRole {
	name: string;
	description?: string;
	position: number;
}

// ===== ProjectRole schema  ===== //
const ProjectRoleSchema = new Schema<IProjectRole>({
	// name: defined the name of the project role
	name: {
		type: String,
		required: [true, "Please provide a name for the role field"],
		unique: true,
		enum: ["admin", "editor", "user", "client"],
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
	// project_id ???
});

const ProjectRole = model("ProjectRole", ProjectRoleSchema);

export default ProjectRole;
