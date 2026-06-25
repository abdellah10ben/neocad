import { model, Schema, Types } from "mongoose";
import mongooseIdValidator from "mongoose-id-validator";

export interface IDocumentCategory {
	name: string;
	project_id: Types.ObjectId;
}

// ===== DocumentCategory schema  ===== //
const DocumentCategorySchema = new Schema<IDocumentCategory>(
	/* DocumentCategory information (to be completed) */
	{
		name: {
			type: String,
			required: [true, "Please provide a name for the DocumentCategory"],
		},
		project_id: {
			type: Schema.Types.ObjectId,
			ref: "Project",
			default: null,
		},
	},
	{ timestamps: true }
);

// Schema plugins
DocumentCategorySchema.plugin(mongooseIdValidator);

const DocumentCategory = model("DocumentCategory", DocumentCategorySchema);

export default DocumentCategory;
