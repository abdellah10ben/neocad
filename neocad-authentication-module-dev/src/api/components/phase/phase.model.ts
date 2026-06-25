import { model, Schema } from "mongoose";

export interface IPhase {
	name: string;
}

// ===== Phase schema  ===== //
const PhaseSchema = new Schema<IPhase>({
	// Phase name
	name: {
		type: String,
		required: [true, "Please provide a name for the phase"],
		unique: true,
		trim: true,
	},
});

const Phase = model("Phase", PhaseSchema);

export default Phase;
