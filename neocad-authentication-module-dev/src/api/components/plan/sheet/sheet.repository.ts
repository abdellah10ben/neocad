import { AbsRepository } from "../../helper";
import Sheet, { ISheet } from "./sheet.model";

export class SheetRepository extends AbsRepository<ISheet> {
	constructor() {
		super(Sheet);
	}
}
