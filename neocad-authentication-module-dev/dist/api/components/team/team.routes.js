"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeamRoutes = void 0;
const express_1 = require("express");
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const auth_1 = require("../../../services/auth");
const checkIdParam_1 = require("../../middleware/checkIdParam");
const team_controller_1 = require("./team.controller");
class TeamRoutes {
    controller = new team_controller_1.TeamController();
    router = (0, express_1.Router)();
    checkIdParam = new checkIdParam_1.CheckIdParam();
    authService;
    constructor(defaultStrategy) {
        this.authService = new auth_1.AuthService();
        this.initRoutes();
    }
    initRoutes() {
        // request param check
        this.router.param("teamId", this.checkIdParam.checkId);
        // ===== BASE ENDPOINTS ===== //
        // add new team
        this.router.post("/", (0, express_async_handler_1.default)(this.controller.httpAddNewTeam));
        // get all teams
        this.router.get("/", (0, express_async_handler_1.default)(this.controller.httpGetAllTeams));
        // ===== SINGLE TEAM ENDPOINTS ===== //
        // get specific team data
        this.router.get("/:teamId", (0, express_async_handler_1.default)(this.controller.httpGetOneTeam));
        // update team data
        this.router.patch("/:teamId", (0, express_async_handler_1.default)(this.controller.httpUpdateTeamData));
    }
}
exports.TeamRoutes = TeamRoutes;
