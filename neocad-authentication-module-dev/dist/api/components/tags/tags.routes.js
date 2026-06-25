"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TagsRoutes = void 0;
const express_1 = require("express");
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const auth_1 = require("../../../services/auth");
const tags_controller_1 = require("./tags.controller");
class TagsRoutes {
    controller = new tags_controller_1.TagsController();
    router = (0, express_1.Router)();
    authService;
    constructor(defaultStrategy) {
        this.authService = new auth_1.AuthService();
        this.initRoutes();
    }
    initRoutes() {
        // ===== BASE ENDPOINTS ===== //
        // add new tag
        this.router.post("/", (0, express_async_handler_1.default)(this.controller.httpAddNewTag));
        // get all tags
        this.router.get("/", (0, express_async_handler_1.default)(this.controller.httpGetAllTags));
        // ===== SINGLE TAG ENDPOINTS ===== //
        // get specific tag
        this.router.get("/:tagId", (0, express_async_handler_1.default)(this.controller.httpGetOneTag));
        // update tag
        this.router.patch("/:tagId", (0, express_async_handler_1.default)(this.controller.httpUpdateTagData));
    }
}
exports.TagsRoutes = TagsRoutes;
