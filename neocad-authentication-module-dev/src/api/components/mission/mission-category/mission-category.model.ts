import { model, Schema, Types } from "mongoose";
import mongooseIdValidator from "mongoose-id-validator";
import autopopulate from "mongoose-autopopulate";

export interface IMissionCategory {
	name: string;
	project_id: Types.ObjectId;
}

// ===== MissionCategory schema  ===== //
const MissionCategorySchema = new Schema<IMissionCategory>({
	// mission category name
	name: {
		type: String,
		required: [true, "Please provide a name for the mission category"],
		unique: true,
		trim: true,
	},
	project_id: {
		type: Schema.Types.ObjectId,
		ref: "Project",
		required: [true, "project_id is required"],
	},
});

MissionCategorySchema.plugin(mongooseIdValidator);
MissionCategorySchema.plugin(autopopulate);

const MissionCategory = model("MissionCategory", MissionCategorySchema);

export default MissionCategory;
