import { model, Schema } from "mongoose";

export interface IPlanCategory {
	name: string;
}

// ===== PlanCategory schema  ===== //
const PlanCategorySchema = new Schema(
	/* PlanCategory information (to be completed) */
	{
		name: {
			type: String,
			required: [true, "Please provide a name for the module"],
			unique: true,
		},
	},
	{ timestamps: true }
);

const PlanCategory = model("PlanCategory", PlanCategorySchema);

export default PlanCategory;
