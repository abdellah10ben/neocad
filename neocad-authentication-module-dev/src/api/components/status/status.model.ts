import { model, Schema } from "mongoose";

export interface IStatus {
	name: string;
	type: string;
}

// ===== Status schema  ===== //
const StatusSchema = new Schema<IStatus>({
	// Status name
	name: {
		type: String,
		required: [true, "Please provide a name for the status"],
		trim: true,
	},
	type: {
		type: String,
		enum: ["project", "mission", "task", "form"],
		required: [true, "Please provide a type for the status"],
	},
});

const Status = model("Status", StatusSchema);

export default Status;
