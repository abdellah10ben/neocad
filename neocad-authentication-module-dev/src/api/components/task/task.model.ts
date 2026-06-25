import { model, Schema, Types } from "mongoose";
import mongooseIdValidator from "mongoose-id-validator";
import autopopulate from "mongoose-autopopulate";
import {IMission} from "../mission/mission.model";

export interface ITaskCheck {
	created_by: Types.ObjectId;
	description: string;
	is_checked: boolean;
}

export interface ITask {
	name: string;
	description: string;
	mission_id: Types.ObjectId & IMission;
	created_by: Types.ObjectId;
	assigned_to_companies: Types.ObjectId[];
	assigned_to_users: Types.ObjectId[];
	related_tasks: [Types.ObjectId];
	parent_task: Types.ObjectId;
	task_category: Types.ObjectId;
	tags: [Types.ObjectId];
	task_checks: Types.DocumentArray<ITaskCheck>;
	plan: Types.ObjectId;
	files: [Types.ObjectId];
	forms: [Types.ObjectId];
	medias: [Types.ObjectId];
	zone: Types.ObjectId;
	level: Types.ObjectId;
	start_date: Date;
	end_date: Date;
	is_completed: boolean;
	is_validated: boolean;
	validated_by: Types.ObjectId;
	priority_id: Types.ObjectId;
	status_id: Types.ObjectId;
	position_x: number;
	position_y: number;
}

// ===== TaskCheck schema  ===== //
const TaskCheckSchema = new Schema<ITaskCheck>({
	created_by: {
		type: Schema.Types.ObjectId,
		ref: "User",
		default: null,
		required: [true, "created_by is required"],
		autopopulate: { maxDepth: 1, select: "_id firstname lastname email" },
	},
	description: {
		type: String,
		default: "Check for task",
	},
	is_checked: {
		type: Boolean,
		default: false,
	},
});

// ===== Task schema  ===== //
const TaskSchema = new Schema<ITask>(
	{
		// task name
		name: {
			type: String,
			//required: [true, "Please provide a name for the task"],
			default: "Task Sample",
			trim: true,
		},

		// task description
		description: {
			type: String,
			default: null,
		},

		mission_id: {
			type: Schema.Types.ObjectId,
			ref: "Mission",
			required: [true, "mission_id is required"],
			autopopulate: { maxDepth: 1, select: "_id  name project_id" },
		},

		created_by: {
			type: Schema.Types.ObjectId,
			ref: "User",
			default: null,
			autopopulate: { maxDepth: 1, select: "_id  firstname lastname" },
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
				autopopulate: { maxDepth: 1, selesct: "_id firstname lastname email" },
			},
		],

		related_tasks: [
			{
				type: Schema.Types.ObjectId,
				ref: "Task",
				autopopulate: { maxDepth: 2 },
			},
		],

		parent_task: {
			type: Schema.Types.ObjectId,
			ref: "Task",
			default: null,
			autopopulate: { maxDepth: 1 },
		},

		task_category: {
			type: Schema.Types.ObjectId,
			ref: "TaskCategory",
			default: null,
		},

		tags: [
			{
				type: Schema.Types.ObjectId,
				ref: "Tags",
				autopopulate: { maxDepth: 1 },
			},
		],

		// Array of self check points that can be added to support the task
		task_checks: {
			type: [
				{
					type: TaskCheckSchema,
				},
			],
			validate: [(val: any) => val.length <= 10, "You can't have more than 10 task checks"],
		},

		// Plan id (Linked with a Plan Schema)
		plan: {
			type: Schema.Types.ObjectId,
			ref: "Plan",
			default: null,
		},

		// Array of id of files. (Linked with a Document Schema)
		files: [
			{
				type: Schema.Types.ObjectId,
				ref: "Document",
			},
		],

		// Array of id of forms. (Linked with a Form Schema)
		forms: [
			{
				type: Schema.Types.ObjectId,
				ref: "Form",
			},
		],

		// Array of id of medias. (Linked with a Media Schema)
		medias: [
			{
				type: Schema.Types.ObjectId,
				ref: "Media",
			},
		],

		zone: {
			type: Schema.Types.ObjectId,
			ref: "Zone",
			autopopulate: { maxDepth: 1 },
			default: null,
		},
		level: {
			type: Schema.Types.ObjectId,
			ref: "Level",
			autopopulate: { maxDepth: 1 },
			default: null,
		},

		// Date of the start of the task
		start_date: {
			type: Date,
			//required: [true, "Please provide a start date for the task"],
			default: new Date("2022-01-01"),
		},

		//  Date of the end of the task
		end_date: {
			type: Date,
			//required: [true, "Please provide a estimated end date for the task"],
			default: new Date("2022-06-01"),
		},

		// if the task is completed or not
		is_completed: {
			type: Boolean,
			default: false,
		},

		// if the task has been validated
		is_validated: {
			type: Boolean,
			default: false,
		},

		// store the user who validated the task
		validated_by: {
			type: Schema.Types.ObjectId,
			ref: "User",
			default: null,
			autopopulate: { maxDepth: 1, select: "_id  firstname lastname email" },
		},

		priority_id: {
			type: Schema.Types.ObjectId,
			ref: "Priority",
			default: null,
			autopopulate: { maxDepth: 1, select: "_id  position" },
		},

		// Current status of the task
		status_id: {
			type: Schema.Types.ObjectId,
			ref: "Status",
			default: null,
		},

		// Positions on the plan
		position_x: {
			type: Number,
			default: null,
		},
		position_y: {
			type: Number,
			default: null,
		},
	},
	{ timestamps: true }
);

// Schema plugins
TaskSchema.plugin(mongooseIdValidator);
TaskSchema.plugin(autopopulate);

const Task = model("Task", TaskSchema);

export default Task;
