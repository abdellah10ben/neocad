import { model, Schema, Types } from "mongoose";
import mongooseIdValidator from "mongoose-id-validator";
import autopopulate from "mongoose-autopopulate";

export interface IAdministrativeDocument {
	name: string;
	file_url: string;
	file_id: Types.ObjectId;
	file_type: string;
	document_category: string;
	upload_by: Types.ObjectId;
	last_updated_by: Types.ObjectId;
	emitter_user: Types.ObjectId;
	emitter_company: Types.ObjectId;
	receiver_user: Types.ObjectId;
	receiver_company: Types.ObjectId;
	required_signature: boolean;
	is_signed: boolean;
	project_id: Types.ObjectId;
}

const AdministrativeFile = model(
	"AdministrativeFile",
	new Schema({}, { strict: false }),
	"administrativedocuments.files"
);

// ===== AdministrativeDocument schema  ===== //
const AdministrativeDocumentSchema = new Schema<IAdministrativeDocument>(
	/* AdministrativeDocument information (to be completed) */
	{
		name: {
			type: String,
			required: [true, "Please provide a name for the Document"],
		},
		file_url: {
			type: String,
			required: [true, "file_url is required"],
		},
		file_id: {
			type: Schema.Types.ObjectId,
			ref: "AdministrativeFile",
			required: [true, "file_id is required"],
		},
		file_type: {
			type: String,
			enum: ["image", "pdf", "sheet", "dwg", "presentation", "other"],
		},
		document_category: {
			type: String,
			enum: ["acceuil", "QPE", "ethique", "other"],
		},
		upload_by: {
			type: Schema.Types.ObjectId,
			ref: "User",
			autopopulate: { maxDepth: 1, select: "_id firstname lastname email" },
			default: null,
		},
		last_updated_by: {
			type: Schema.Types.ObjectId,
			ref: "User",
			autopopulate: { maxDepth: 1, select: "_id firstname lastname email" },
			default: null,
		},
		emitter_user: {
			type: Schema.Types.ObjectId,
			ref: "User",
			autopopulate: { maxDepth: 1, select: "_id firstname lastname email" },
			default: null,
		},
		emitter_company: {
			type: Schema.Types.ObjectId,
			ref: "Company",
			autopopulate: { maxDepth: 1, select: "_id name" },
			default: null,
		},
		receiver_user: {
			type: Schema.Types.ObjectId,
			ref: "User",
			autopopulate: { maxDepth: 1, select: "_id firstname lastname email" },
			default: null,
		},
		receiver_company: {
			type: Schema.Types.ObjectId,
			ref: "Company",
			autopopulate: { maxDepth: 1, select: "_id name" },
			default: null,
		},
		required_signature: {
			type: Boolean,
			default: false,
		},
		is_signed: {
			type: Boolean,
			default: false,
		},
		project_id: {
			type: Schema.Types.ObjectId,
			required: [true, "project_id is required"],
			ref: "Project",
			default: null,
		},
	},
	{ timestamps: true }
);

// Schema plugins
AdministrativeDocumentSchema.plugin(mongooseIdValidator);
AdministrativeDocumentSchema.plugin(autopopulate);

const AdministrativeDocument = model("AdministrativeDocument", AdministrativeDocumentSchema);

export default AdministrativeDocument;
