import { AbsRepository } from "../helper";
import Document, { IDocument } from "./document.model";

export class DocumentRepository extends AbsRepository<IDocument> {
	constructor() {
		super(Document);
	}
}
