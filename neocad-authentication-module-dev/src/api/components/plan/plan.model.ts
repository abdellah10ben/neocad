import { model, Schema, Types } from "mongoose";
import mongooseIdValidator from "mongoose-id-validator";
import autopopulate from "mongoose-autopopulate";

export interface IPlan {
	name: string;
	description: string;
	project_id: Types.ObjectId;
	mission_id: Types.ObjectId;
	plan_category: Types.ObjectId;
	sheets: [Types.ObjectId];
	active_sheet: Types.ObjectId;
	upload_by: Types.ObjectId;
	is_confirmed: boolean;
	status: string;
	validate_by: Types.ObjectId;
	zone: Types.ObjectId;
	level: Types.ObjectId;
	is_archived: boolean;
	deleted_at: Date;
}

// ===== Plan schema  ===== //
const PlanSchema = new Schema<IPlan>(
	/* Plan information (to be completed) */
	{
		name: {
			type: String,
			required: [true, "Please provide a name for the plan"],
		},

		description: {
			type: String,
			default: null,
		},

		project_id: {
			type: Schema.Types.ObjectId,
			ref: "Project",
			required: [true, "project_id is required"],
			default: null,
		},

		mission_id: {
			type: Schema.Types.ObjectId,
			ref: "Mission",
			default: null,
		},

		plan_category: {
			type: Schema.Types.ObjectId,
			ref: "PlanCategory",
			default: null,
		},

		sheets: [
			{
				type: Schema.Types.ObjectId,
				ref: "Sheet",
				default: null,
				autopopulate: { maxDepth: 1 },
			},
		],

		active_sheet: {
			type: Schema.Types.ObjectId,
			ref: "Sheet",
			default: null,
			autopopulate: { maxDepth: 1 },
		},

		upload_by: {
			type: Schema.Types.ObjectId,
			ref: "User",
			//required: [true, "upload_by is required"],
			default: null,
		},

		is_confirmed: {
			type: Boolean,
			default: false,
		},

		status: {
			type: String,
			enum: ["is_checking", "confirmed", "in_use"],
			default: "is_checking",
		},

		validate_by: {
			type: Schema.Types.ObjectId,
			ref: "User",
			default: null,
		},

		zone: {
			type: Schema.Types.ObjectId,
			ref: "Zone",
			required: [true, "zone is required"],
			autopopulate: { maxDepth: 1 },
			default: null,
		},
		level: {
			type: Schema.Types.ObjectId,
			ref: "Level",
			required: [true, "level is required"],
			autopopulate: { maxDepth: 1 },
			default: null,
		},

		is_archived: {
			type: Boolean,
			default: false,
		},

		deleted_at: {
			type: Date,
			default: null,
		},
	},
	{ timestamps: true }
);

// Schema plugins
PlanSchema.plugin(mongooseIdValidator);
PlanSchema.plugin(autopopulate);

const Plan = model("Plan", PlanSchema);

export default Plan;
