import { model, Schema } from "mongoose";

export interface ITeam {
	name: string;
}

// ===== Team schema  ===== //
const TeamSchema = new Schema<ITeam>(
	{
		// Team name
		name: {
			type: String,
			required: [true, "Please provide a name for the team"],
			default: "Team sample",
		},
		// project_id ???
	},
	{ timestamps: true }
);

const Team = model("Team", TeamSchema);

export default Team;
