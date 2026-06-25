"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StockageZoneRepository = void 0;
const helper_1 = require("../helper");
const stockage_zone_model_1 = __importDefault(require("./stockage-zone.model"));
class StockageZoneRepository extends helper_1.AbsRepository {
    constructor() {
        super(stockage_zone_model_1.default);
    }
}
exports.StockageZoneRepository = StockageZoneRepository;
