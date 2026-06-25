import { model, Schema, Types } from "mongoose";
import mongooseIdValidator from "mongoose-id-validator";
import autopopulate from "mongoose-autopopulate";

export interface ISheet {
	name: string;
	plan_id: Types.ObjectId;
	file_url: string;
	file_id: Types.ObjectId;
	upload_by: Types.ObjectId;
	is_current_sheet: boolean;
	is_readonly: boolean;
	is_multipage: boolean;
	page_count: number;
	version: number;
	version_date: Date;
	last_editor_id: Types.ObjectId;
}

const SheetFile = model("SheetFile", new Schema({}, { strict: false }), "sheets.files");

// ===== Sheet schema  ===== //
const SheetSchema = new Schema<ISheet>(
	/* Sheet information (to be completed) */
	{
		name: {
			type: String,
			required: [true, "Please provide a name for the sheet"],
		},

		plan_id: {
			type: Schema.Types.ObjectId,
			ref: "Plan",
			//required: [true, "plan_id is required"],
			default: null,
		},

		file_url: {
			type: String,
			required: [true, "sheet_url is required"],
		},

		file_id: {
			type: Schema.Types.ObjectId,
			ref: "SheetFile",
			required: [true, "file_id is required"],
		},

		upload_by: {
			type: Schema.Types.ObjectId,
			ref: "User",
			default: null,
		},

		is_current_sheet: {
			type: Boolean,
			default: false,
		},

		is_readonly: {
			type: Boolean,
			default: false,
		},

		is_multipage: {
			type: Boolean,
			default: false,
		},

		page_count: {
			type: Number,
			default: 1,
		},

		version: {
			type: Number,
			default: 1,
		},

		version_date: {
			type: Date,
			default: null,
		},

		last_editor_id: {
			type: Schema.Types.ObjectId,
			ref: "User",
			default: null,
		},
	},
	{ timestamps: true }
);

// Schema plugins
SheetSchema.plugin(mongooseIdValidator);
SheetSchema.plugin(autopopulate);

const Sheet = model("Sheet", SheetSchema);

// TODO use pre(save) to update version number

export default Sheet;
