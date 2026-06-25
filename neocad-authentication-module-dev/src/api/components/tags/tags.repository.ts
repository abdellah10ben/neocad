import { AbsRepository } from "../helper";
import Tags, { ITags } from "./tags.model";

export class TagsRepository extends AbsRepository<ITags> {
	constructor() {
		super(Tags);
	}
}
