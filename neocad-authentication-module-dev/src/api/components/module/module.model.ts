import { model, Schema } from "mongoose";

export interface IModule {
	name: string;
	description?: string;
}

// ===== Module schema  ===== //
const ModuleSchema = new Schema<IModule>(
	/* Module information (to be completed) */
	{
		name: {
			type: String,
			required: [true, "Please provide a name for the module"],
			unique: true,
		},
		description: {
			type: String,
			default: null,
		},
	}
);

const Module = model("Module", ModuleSchema);

export default Module;
