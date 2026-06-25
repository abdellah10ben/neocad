"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MissionRoutes = void 0;
const express_1 = require("express");
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const express_validator_1 = require("express-validator");
const auth_1 = require("../../../services/auth");
const checkIdParam_1 = require("../../middleware/checkIdParam");
const mission_controller_1 = require("./mission.controller");
class MissionRoutes {
    controller = new mission_controller_1.MissionController();
    router = (0, express_1.Router)();
    checkIdParam = new checkIdParam_1.CheckIdParam();
    authService;
    constructor(defaultStrategy) {
        this.authService = new auth_1.AuthService();
        this.initRoutes();
    }
    initRoutes() {
        this.router.param("missionId", this.checkIdParam.checkId);
        // ===== Base endpoints ===== //
        // Add new mission
        this.router.post("/", [], (0, express_async_handler_1.default)(this.controller.httpAddNewMission));
        // get all project's missions
        this.router.get("/", [], (0, express_async_handler_1.default)(this.controller.httpGetMissionsList));
        // ===== Mission Categories ===== //
        // create mission category
        this.router.post("/categories", [], (0, express_async_handler_1.default)(this.controller.httpAddNewMissionCategory));
        // get all mission categories
        this.router.get("/categories", [], (0, express_async_handler_1.default)(this.controller.httpGetMissionCategoriesList));
        // ===== Single mission ===== //
        // get one mission
        this.router.get("/:missionId", [], (0, express_async_handler_1.default)(this.controller.httpGetOneMission));
        // update mission data
        this.router.patch("/:missionId", [
            (0, express_validator_1.check)(["companies", "users", "created_by"])
                .not()
                .exists()
                .withMessage((_, { path }) => `route not valid for updating ${path}`),
            this.authService.validateRequest,
        ], (0, express_async_handler_1.default)(this.controller.httpUpdateMission));
        // ===== Mission's users and companies ===== //
        // add users to mission
        this.router.post("/:missionId/users", [], (0, express_async_handler_1.default)(this.controller.httpAddUserToMission));
        // add companies to mission
        this.router.post("/:missionId/companies", [], (0, express_async_handler_1.default)(this.controller.httpAddCompanyToMission));
        // get all participants of a mission (filter by users or companies with the '?type' query params)
        this.router.get("/:missionId/participants", [], (0, express_async_handler_1.default)(this.controller.httpGetMissionParticipants));
    }
}
exports.MissionRoutes = MissionRoutes;
