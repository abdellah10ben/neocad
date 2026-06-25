import { model, Schema, Types } from "mongoose";

export interface ICompanyType {
	name: string;
}

// ===== Company type schema ===== //
const CompanyTypeSchema = new Schema<ICompanyType>({
	// name: defined the name of the type of company (e.g.: societe-mere, societe-externe, etc.)
	name: {
		type: String,
		required: [true, "Please provide a name for the company type field"],
		minLength: [2, "The company type name should be at least 2 characters long"],
		unique: true,
		trim: true,
	},
});

const CompanyType = model("CompanyType", CompanyTypeSchema);

export default CompanyType;
