import { model, Schema } from "mongoose";

export interface IJob {
	name: string;
}

// ===== Job schema  ===== //
const JobSchema = new Schema<IJob>({
	// name: defined the name of the job (ex: directeur, peintre, macon, etc..)
	name: {
		type: String,
		required: [true, "Please provide a name for the field"],
		minLength: [2, "The job name should be at least 2 characters long"],
		trim: true,
		unique: true,
	},
});

const Job = model("Job", JobSchema);

export default Job;
