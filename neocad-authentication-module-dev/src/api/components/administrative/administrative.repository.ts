import { AbsRepository } from "../helper";
import AdministrativeDocument, { IAdministrativeDocument } from "./administrative.model";

export class AdministrativeDocumentRepository extends AbsRepository<IAdministrativeDocument> {
	constructor() {
		super(AdministrativeDocument);
	}
}
