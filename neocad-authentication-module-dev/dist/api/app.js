"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppInstance = void 0;
const express_1 = __importDefault(require("express"));
const express_2 = require("./express");
class AppInstance {
    _app = (0, express_1.default)();
    // constructor
    constructor() {
        // init express here
        (0, express_2.initExpressApp)(this._app);
    }
    /**
     * App instance getter
     *
     * @returns {Application} Return Express app
     */
    get app() {
        return this._app;
    }
}
exports.AppInstance = AppInstance;
