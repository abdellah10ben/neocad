import { model, Schema, Types } from "mongoose";
import mongooseIdValidator from "mongoose-id-validator";

export interface ILevel {
	_id: Types.ObjectId;
	project_id: Types.ObjectId;
	name: string;
}

// ===== Level schema  ===== //
const LevelSchema = new Schema<ILevel>({
	project_id: {
		type: Schema.Types.ObjectId,
		ref: "Project",
		//required: [true, "A level must be affiliate with a project"],
	},
	name: {
		type: String,
		required: [true, "A level must have a number"],
		max: [100, "A level number must be less than 100"],
	},
});

// Schema plugins
LevelSchema.plugin(mongooseIdValidator);

const Level = model("Level", LevelSchema);

export default Level;
