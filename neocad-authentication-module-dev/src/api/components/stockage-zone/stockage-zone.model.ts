import { model, Schema, Types } from "mongoose";
import mongooseIdValidator from "mongoose-id-validator";
import autopopulate from "mongoose-autopopulate";

export interface IStockageZone {
	project_id: Types.ObjectId;
	name: string;
	stocked_materials: string[];
	level: Types.ObjectId;
	stockage_zone_access_description: string;
}

// ===== StockageZone schema  ===== //
const StockageZoneSchema = new Schema<IStockageZone>({
	project_id: {
		type: Schema.Types.ObjectId,
		ref: "Project",
		required: [true, "A stockage-zone must be affiliate with a project"],
	},
	name: {
		type: String,
		required: [true, "Please provide a name for the stockage-zone"],
		default: null,
	},
	stocked_materials: [
		{
			type: String,
			default: null,
		},
	],
	level: {
		type: Schema.Types.ObjectId,
		ref: "Level",
		default: null,
		autopopulate: true,
	},
	stockage_zone_access_description: {
		type: String,
		default: null,
	},
});

// Schema plugins
StockageZoneSchema.plugin(mongooseIdValidator);
StockageZoneSchema.plugin(autopopulate);

const StockageZone = model("StockageZone", StockageZoneSchema);

export default StockageZone;
