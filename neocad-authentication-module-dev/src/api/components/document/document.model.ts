import { model, Schema, Types } from "mongoose";
import mongooseIdValidator from "mongoose-id-validator";
import autopopulate from "mongoose-autopopulate";
/* import { IUser } from "../user/user.model"; */
import { IUser } from "@/components/user/user.model";

export interface IDocument {
	name: string;
	file_url: string;
	file_id: Types.ObjectId;
	file_type: string;
	indice: string;
	versions: IDocumentVersion[];
	// visa: Types.ObjectId;
	project_id: Types.ObjectId;
	mission_id: Types.ObjectId;
	filters: IDocumentFilters;
	createdAt: Date;
	updatedAt: Date;
}

interface IDocumentVersion {
	name: string;
	file_url: string;
	file_id: Types.ObjectId;
	indice: string;
	// visa: Types.ObjectId;
	emitter: Types.ObjectId;
	createdAt: Date;
}

interface IDocumentFilters {
	emitter: Types.ObjectId & IUser;
	document_category: Types.ObjectId;
	lot: Types.ObjectId;
	zone: Types.ObjectId;
	level: Types.ObjectId;
	phase: Types.ObjectId;
	reference_number: string;
	teams: Types.ObjectId[];
}

// ===== DocFile schema (file storing)  ===== //
const DocFile = model("DocFile", new Schema({}, { strict: false }), "documents.files");

// ===== DocumentVersion schema  ===== //
const DocumentVersionSchema = new Schema<IDocumentVersion>({
	name: {
		type: String,
		default: null,
	},
	file_url: {
		type: String,
		required: [true, "file_url is required"],
	},
	file_id: {
		type: Schema.Types.ObjectId,
		ref: "DocFile",
		required: [true, "file_id is required"],
	},
	indice: { type: String, required: [true, "indice is required"] },
	emitter: {
		type: Schema.Types.ObjectId,
		ref: "User",
		autopopulate: { maxDepth: 2, select: "_id firstname lastname email company._id company.name" },
		default: null,
	},
	createdAt: {
		type: Date,
		required: [true, "createdAt is required"],
	},
});

// ===== DocumentFilters schema  ===== //
const DocumentFiltersSchema = new Schema<IDocumentFilters>({
	emitter: {
		type: Schema.Types.ObjectId,
		ref: "User",
		autopopulate: { maxDepth: 1, select: "_id firstname lastname email company" },
		default: null,
	},
	document_category: {
		type: Schema.Types.ObjectId,
		ref: "DocumentCategory",
		autopopulate: { maxDepth: 1 },
		default: null,
	},
	lot: {
		type: Schema.Types.ObjectId,
		ref: "Lot",
		//required: [true, "lot is required"],
		autopopulate: { maxDepth: 1 },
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
	phase: {
		type: Schema.Types.ObjectId,
		ref: "Phase",
		//required: [true, "phase is required"],
		autopopulate: { maxDepth: 1 },
		default: null,
	},
	reference_number: {
		type: String,
		default: null,
	},
	teams: [
		{
			type: Schema.Types.ObjectId,
			ref: "Team",
			autopopulate: { maxDepth: 1 },
			default: null,
		},
	],
});

// ===== Document schema  ===== //
const DocumentSchema = new Schema<IDocument>(
	/* Document information (to be completed) */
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
			ref: "DocFile",
			required: [true, "file_id is required"],
		},
		file_type: {
			type: String,
			enum: ["image", "pdf", "sheet", "dwg", "presentation", "other"],
		},
		indice: {
			type: String,
			default: "A",
		},
		versions: [
			{
				type: DocumentVersionSchema,
			},
		],
		project_id: {
			type: Schema.Types.ObjectId,
			required: [true, "project_id is required"],
			ref: "Project",
			autopopulate: { maxDepth: 1, select: "_id name" },
			default: null,
		},
		mission_id: {
			type: Schema.Types.ObjectId,
			ref: "Mission",
			default: null,
		},
		filters: {
			type: DocumentFiltersSchema,
			default: null,
		},
	},
	{ timestamps: true }
);

// Schema plugins
DocumentSchema.plugin(mongooseIdValidator);
DocumentSchema.plugin(autopopulate);

// Document Middlewares
// increment the reference_number for the new inserted document based on the last document
DocumentSchema.pre("save", async function (next) {});

const Document = model("Document", DocumentSchema);

export default Document;
