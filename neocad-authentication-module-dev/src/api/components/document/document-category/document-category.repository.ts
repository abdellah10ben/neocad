import { AbsRepository } from "../../helper";
import DocumentCategory, { IDocumentCategory } from "./document-category.model";

export class DocumentCategoryRepository extends AbsRepository<IDocumentCategory> {
	constructor() {
		super(DocumentCategory);
	}
}
