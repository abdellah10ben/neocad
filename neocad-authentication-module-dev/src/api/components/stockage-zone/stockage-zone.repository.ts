import { AbsRepository } from "../helper";
import StockageZone, { IStockageZone } from "./stockage-zone.model";

export class StockageZoneRepository extends AbsRepository<IStockageZone> {
	constructor() {
		super(StockageZone);
	}
}
