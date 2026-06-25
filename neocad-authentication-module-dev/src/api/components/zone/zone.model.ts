import { model, Schema, Types } from "mongoose";
import mongooseIdValidator from "mongoose-id-validator";
import autopopulate from "mongoose-autopopulate";

export interface IZone {
	project_id: Types.ObjectId;
	name: string;
	level: Types.ObjectId;
	zone_access_description: string;
}

// ===== Zone schema  ===== //
const ZoneSchema = new Schema<IZone>({
	project_id: {
		type: Schema.Types.ObjectId,
		ref: "Project",
		//required: [true, "A zone must be affiliate with a project"],
	},
	name: {
		type: String,
		required: [true, "Please provide a name for the zone"],
		default: null,
	},
	level: {
		type: Schema.Types.ObjectId,
		ref: "Level",
		default: null,
		autopopulate: true,
	},
	// TODO add accessible_by field ?
	zone_access_description: {
		type: String,
		default: null,
	},
});

// Schema plugins
ZoneSchema.plugin(mongooseIdValidator);
ZoneSchema.plugin(autopopulate);

const Zone = model("Zone", ZoneSchema);

export default Zone;
