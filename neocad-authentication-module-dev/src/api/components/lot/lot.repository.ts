import { AbsRepository } from "../helper";
import Lot, { ILot } from "./lot.model";

export class LotRepository extends AbsRepository<ILot> {
	constructor() {
		super(Lot);
	}
}
