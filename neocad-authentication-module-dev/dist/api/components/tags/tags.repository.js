"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TagsRepository = void 0;
const helper_1 = require("../helper");
const tags_model_1 = __importDefault(require("./tags.model"));
class TagsRepository extends helper_1.AbsRepository {
    constructor() {
        super(tags_model_1.default);
    }
}
exports.TagsRepository = TagsRepository;
