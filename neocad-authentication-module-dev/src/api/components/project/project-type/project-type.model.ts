import { model, Schema } from "mongoose";

export interface IProjectType {
	name: string;
}

// ===== Project schema  ===== //
const ProjectTypeSchema = new Schema<IProjectType>({
	name: {
		type: String,
		required: [true, "Please provide a name for the project type"],
		minLength: [2, "Please provide a minimum length of 2 characters for the project type"],
		unique: true,
	},
});

const ProjectType = model("ProjectType", ProjectTypeSchema);

export default ProjectType;
