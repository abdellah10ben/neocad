import { model, Schema } from "mongoose";

export interface ITags {
	name: string;
	color: string;
}

// ===== Tags schema  ===== //
const TagsSchema = new Schema<ITags>(
	{
		// Tag name
		name: {
			type: String,
			required: [true, "Please provide a name for the tag"],
			default: "Tag sample",
		},
		color: {
			type: String,
			default: null,
		},
		// project_id ???
	},
	{ timestamps: true }
);

const Tags = model("Tags", TagsSchema);

export default Tags;
