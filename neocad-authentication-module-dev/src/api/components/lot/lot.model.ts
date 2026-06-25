import { model, Schema, Types } from "mongoose";

export interface ILot {
	name: string;
	project_id: Types.ObjectId;
}

// ===== Lot schema  ===== //
const LotSchema = new Schema<ILot>({
	// Lot name
	name: {
		type: String,
		required: [true, "Please provide a name for the lot"],
		unique: true,
		trim: true,
	},
	project_id: {
		type: Schema.Types.ObjectId,
		ref: "Project",
		//required: [true, "project is required"],
		default: null,
	},
});

const Lot = model("Lot", LotSchema);

export default Lot;
