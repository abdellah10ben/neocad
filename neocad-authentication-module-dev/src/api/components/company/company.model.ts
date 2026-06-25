import { model, Schema, Types } from "mongoose";
import autopopulate from "mongoose-autopopulate";
import mongooseIdValidator from "mongoose-id-validator";

export interface ICompany {
	name: string;
	siret: string;
	address: string;
	postal_code: string;
	company_type: Types.ObjectId;
	business_sector: string;
	access: [Types.ObjectId];
	administrator: Types.ObjectId;
	status: string;
	has_been_validated: boolean;
	is_valid_company: boolean;
	parent_company: Types.ObjectId;
}

// ===== Company schema  ===== //
const CompanySchema = new Schema<ICompany>(
	{
		/* company information (to be completed) */
		name: {
			type: String,
			required: [true, "Please provide a name"],
			trim: true,
		},
		siret: {
			type: String,
			required: [true, "Please provide a siret number"],
			//unique: true,
		},
		address: {
			type: String,
			default: null,
		},
		postal_code: {
			type: String,
			default: null,
		},

		/* company_type: defined the type of the company. Linked with the CompanyType schema */
		company_type: {
			type: Schema.Types.ObjectId,
			ref: "CompanyType",
			default: null,
			autopopulate: { maxDepth: 1 },
		},

		/* business_sector: defined the business sector of the company. */
		business_sector: {
			type: String,
			default: null,
		},

		/* access: id array that refer to the Module schema that lists the different application's modules. 
		This field can be used to define enterprise accesses */
		access: [
			{
				type: Schema.Types.ObjectId,
				ref: "Module",
				default: null,
				autopopulate: { maxDepth: 1 },
			},
		],

		// administrator: defined the administrator of the company. He have all the permissions on the company
		administrator: {
			type: Schema.Types.ObjectId,
			ref: "User",
			default: null,
		},

		/* status: defines the status of the company. May be useful for temporary workers 
		(their status is defined as isNotActive once they have finished their intervention on the site for example) */
		status: {
			type: String,
			enum: ["isActive", "isNotActive"],
			required: true,
			default: "isNotActive",
		},

		// check if the company has been validated with the SIRENE API
		has_been_validated: {
			type: Boolean,
			default: false,
		},

		// flag to know if company is valid from SIRENE API
		is_valid_company: {
			type: Boolean,
			default: false,
		},

		/* parent_company: refers to the id of the parent company of which this company is represented. 
		Example (painting company is dependent on the parent company) */
		parent_company: {
			type: Schema.Types.ObjectId,
			ref: "Company",
			default: null, // the main company has no parent company
			autopopulate: { maxDepth: 1 },
		},
	},
	{ timestamps: true }
);

// Schema plugins
CompanySchema.plugin(mongooseIdValidator);
CompanySchema.plugin(autopopulate);

const Company = model("Company", CompanySchema);

export default Company;
