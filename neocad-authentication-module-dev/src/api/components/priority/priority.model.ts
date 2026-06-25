import { model, Schema } from "mongoose";

export interface IPriority {
	name: string;
	position: number;
}

// ===== Priority schema  ===== //
const PrioritySchema = new Schema<IPriority>({
	// Priority name
	name: {
		type: String,
		required: [true, "Please provide a name for the Priority"],
		unique: true,
		trim: true,
	},
	position: {
		type: Number,
		min: 1,
		max: 5,
	},
});

const Priority = model("Priority", PrioritySchema);

export default Priority;
