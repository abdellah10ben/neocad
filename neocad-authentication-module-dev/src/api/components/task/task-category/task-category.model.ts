import { model, Schema, Types } from "mongoose";
import mongooseIdValidator from "mongoose-id-validator";
import autopopulate from "mongoose-autopopulate";

export interface ITaskCategory {
	name: string;
	project_id: Types.ObjectId;
}

// ===== TaskCategory schema  ===== //
const TaskCategorySchema = new Schema({
	// task category name
	name: {
		type: String,
		required: [true, "Please provide a name for the task category"],
		unique: true,
		trim: true,
	},
	project_id: {
		type: Schema.Types.ObjectId,
		ref: "Project",
		required: [true, "project_id is required"],
	},
});

TaskCategorySchema.plugin(mongooseIdValidator);
TaskCategorySchema.plugin(autopopulate);

const TaskCategory = model("TaskCategory", TaskCategorySchema);

export default TaskCategory;
