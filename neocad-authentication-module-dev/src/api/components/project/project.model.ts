import { model, Schema, Types } from "mongoose";
import mongooseIdValidator from "mongoose-id-validator";
import autopopulate from "mongoose-autopopulate";

export interface IRegulations {
	horaires: string;
	noise_level: number;
}

export interface IProject {
	name: string;
	address: string;
	description: string;
	project_image: string;
	type: Types.ObjectId;
	created_by: Types.ObjectId;
	created_at: Date;
	project_admin: Types.ObjectId;
	participant_users: Types.ObjectId[];
	participant_companies: Types.ObjectId[];
	start_date: Date;
	end_date: Date;
	zones: Types.ObjectId[];
	regulations: Types.Subdocument<IRegulations>;
	current_phase: Types.ObjectId;
	status: Types.ObjectId;
	deleted_at: Date;
	is_archived: boolean;
}

const RegulationsSchema = new Schema<IRegulations>({
	horaires: {
		type: String,
		default: "1h",
	},
	noise_level: {
		type: Number,
		default: 0,
	},
});

// ===== Project schema  ===== //
const ProjectSchema = new Schema<IProject>(
	{
		// Project basic data (to be completed)
		name: {
			type: String,
			required: [true, "Please provide a name"],
			unique: true,
			trim: true,
		},
		address: {
			type: String,
			default: null,
		},
		description: {
			type: String,
			default: null,
		},

		// Project image
		project_image: {
			type: String,
			default: null,
		},

		// Chantier type id. (Linked with a ProjectType Schema)
		type: {
			type: Schema.Types.ObjectId,
			ref: "ProjectType",
			default: null,
		},

		// Project creator
		created_by: {
			type: Schema.Types.ObjectId,
			ref: "User",
			default: null,
		},

		// creation date of the project
		created_at: {
			type: Date,
			default: null,
		},

		// Project admin
		project_admin: {
			type: Schema.Types.ObjectId,
			ref: "User",
			default: null,
		},

		// Array of id of the participant users of the chantier/project
		participant_users: [
			{
				type: Schema.Types.ObjectId,
				ref: "User",
				autopopulate: { maxDepth: 1 },
			},
		],
		// Array of id of the participant companies of the chantier/project
		participant_companies: [
			{
				type: Schema.Types.ObjectId,
				ref: "Company",
				autopopulate: { maxDepth: 2 },
			},
		],

		// Date of the start of the chantier/project
		start_date: {
			type: Date,
			//required: [true, "Please provide a start date for the construction site"],
			default: new Date("2022-01-01"),
		},

		// Estimated date of the end of the chantier/project
		end_date: {
			type: Date,
			//required: [true, "Please provide a estimated end date for the construction site"],
			default: new Date("2022-06-01"),
		},

		// Array of all the zones of the project/chantier
		zones: [
			{
				type: Schema.Types.ObjectId,
				ref: "Zone",
			},
		],

		// Id of a Regulation Schema that have several regulations related to the current project
		regulations: {
			type: RegulationsSchema,
		},

		current_phase: {
			type: Schema.Types.ObjectId,
			ref: "Phase",
			default: null,
		},

		// Current status of the chantier/project
		status: {
			type: Schema.Types.ObjectId,
			ref: "Status",
			default: null,
		},

		// date when the project has been deleted
		deleted_at: {
			type: Date,
			default: null,
		},

		// is the project archived
		is_archived: {
			type: Boolean,
			default: false,
		},
	},
	{ timestamps: true }
);

// Schema plugins
ProjectSchema.plugin(mongooseIdValidator);
ProjectSchema.plugin(autopopulate);

const Project = model("Project", ProjectSchema);

export default Project;
