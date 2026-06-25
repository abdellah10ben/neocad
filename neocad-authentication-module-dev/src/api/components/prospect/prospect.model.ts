import { model, Schema, Types } from "mongoose";
import autopopulate from "mongoose-autopopulate";
import mongooseIdValidator from "mongoose-id-validator";

export interface IProspect {
	firstname: string;
	lastname: string;
	email: string;
	companyname: string;
	phone: string;
	isActive: boolean;
	access: [Types.ObjectId];
}

// ===== Prospect schema  ===== //
const ProspectSchema = new Schema<IProspect>(
	{
		// firstname: defined the first name of the prospect's contact
		firstname: {
			type: String,
			required: [true, "Please provide a first name for the field"],
			minLength: [2, "Firstname should be at least 2 characters long"],
			trim: true,
		},
		//lastname: defined the last name of the prospect's contact
		lastname: {
			type: String,
			required: [true, "Please provide a last name for the field"],
			minLength: [2, "Lastname should be at least 2 characters long"],
			trim: true,
		},
		//email: defined the email of the prospect's contact
		email: {
			type: String,
			unique: true,
			match: [
				/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
				"Please provide a valid email",
			],
			required: [true, "Please provide an email"],
		},
		//companyname: defined the name of the company of the prospect's contact
		companyname: {
			type: String,
			required: [true, "Please provide a name for the field"],
		},
		//phone: defined the phone number of the prospect's contact
		phone: {
			type: String,
		},
		//isActive: defined if the prospect is active or inactive
		isActive: {
			type: Boolean,
			default: true,
		},
		//modules: defined the modules the prospects is interested in and their access
		access: [
			{
				type: Schema.Types.ObjectId,
				ref: "Module",
				required: [true, "Please choose at least one module"],
			},
		],
	},
	{ timestamps: true }
);

// Schema plugins
ProspectSchema.plugin(mongooseIdValidator);
ProspectSchema.plugin(autopopulate);

const Prospect = model("Prospect", ProspectSchema);

export default Prospect;
