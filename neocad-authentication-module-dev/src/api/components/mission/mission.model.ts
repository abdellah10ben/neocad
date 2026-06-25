import { model, Schema, Types } from "mongoose";
import mongooseIdValidator from "mongoose-id-validator";
import autopopulate from "mongoose-autopopulate";

export interface IMission {
	name: string;
	description: string;
	created_by: Types.ObjectId;
	mission_manager: Types.ObjectId;
	assigned_to_companies: Types.ObjectId[];
	assigned_to_users: Types.ObjectId[];
	project_id: Types.ObjectId;
	mission_category: Types.ObjectId;
	zone: Types.ObjectId;
	level: Types.ObjectId;
	phase_id: Types.ObjectId;
	start_date: Date;
	end_date: Date;
	is_completed: boolean;
	is_overdue: boolean;
	priority_id: Types.ObjectId;
	status_id: Types.ObjectId;
	progress: number;
	deleted_at: Date;
	is_archived: boolean;
}

// ===== Mission schema  ===== //
const MissionSchema = new Schema<IMission>(
	{
		// mission name
		name: {
			type: String,
			required: [true, "Please provide a name for the mission"],
			trim: true,
		},

		// mission description
		description: {
			type: String,
			default: null,
		},

		// mission's creator
		created_by: {
			type: Schema.Types.ObjectId,
			ref: "User",
			default: null,
		},

		// manager of the mission
		mission_manager: {
			type: Schema.Types.ObjectId,
			ref: "User",
			default: null,
			autopopulate: { maxDepth: 1 },
		},

		assigned_to_companies: [
			{
				type: Schema.Types.ObjectId,
				ref: "Company",
				default: null,
				autopopulate: { maxDepth: 1, select: "_id name" },
			},
		],
		assigned_to_users: [
			{
				type: Schema.Types.ObjectId,
				ref: "User",
				default: null,
				autopopulate: { maxDepth: 1, select: "_id firstname lastname email" },
			},
		],

		project_id: {
			type: Schema.Types.ObjectId,
			ref: "Project",
			required: [true, "project_id is required"],
		},

		mission_category: {
			type: Schema.Types.ObjectId,
			ref: "MissionCategory",
			default: null,
		},

		zone: {
			type: Schema.Types.ObjectId,
			ref: "Zone",
			//required: [true, "zone is required"],
			autopopulate: { maxDepth: 1 },
			default: null,
		},
		level: {
			type: Schema.Types.ObjectId,
			ref: "Level",
			//required: [true, "level is required"],
			autopopulate: { maxDepth: 1 },
			default: null,
		},

		phase_id: {
			type: Schema.Types.ObjectId,
			ref: "Phase",
			default: null,
			autopopulate: { maxDepth: 1 },
		},

		// Date of the start of the mission
		start_date: {
			type: Date,
			//required: [true, "Please provide a start date for the mission"],
			default: new Date("2022-01-01"),
		},

		// Date of the end of the mission
		end_date: {
			type: Date,
			//required: [true, "Please provide a estimated end date for the mission"],
			default: new Date("2022-06-01"),
		},

		// if the mission is completed or not (when all mission's tasks are completed)
		is_completed: {
			type: Boolean,
			default: false,
		},

		// if the mission is late
		is_overdue: {
			type: Boolean,
			default: false,
		},

		priority_id: {
			type: Schema.Types.ObjectId,
			ref: "Priority",
			autopopulate: { maxDepth: 1 },
		},

		// Current status of the mission
		status_id: {
			type: Schema.Types.ObjectId,
			ref: "Status",
			default: null,
		},

		progress: {
			type: Number,
			min: 0,
			max: 100,
		},

		deleted_at: {
			type: Date,
			default: null,
		},

		is_archived: {
			type: Boolean,
			default: false,
		},
	},
	{ timestamps: true }
);

// Schema plugins
MissionSchema.plugin(mongooseIdValidator);
MissionSchema.plugin(autopopulate);

const Mission = model("Mission", MissionSchema);

export default Mission;
