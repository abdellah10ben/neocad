"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
const http_1 = require("http");
const global_1 = require("./config/global");
const mongo_1 = require("./services/mongo");
const ErrorHandler_1 = __importDefault(require("./errors/ErrorHandler"));
const app_1 = require("./api/app");
const logger_1 = require("./config/logger");
// Server startup
(async function start() {
    try {
        // connect database
        const connection = await (0, mongo_1.connectDB)();
        // init express server
        const app = new app_1.AppInstance().app;
        const server = (0, http_1.createServer)(app);
        // start server
        const PORT = global_1.env.PORT || 4000;
        server.listen(PORT, () => logger_1.logger.info(`Server is running in ${global_1.env.NODE_ENV} mode on port ${PORT}`));
        server.on("close", () => {
            // close db conection
            connection.close();
            logger_1.logger.info("Node server closed");
        });
    }
    catch (err) {
        // call error handler here
        await new ErrorHandler_1.default().handlerError(err);
    }
})();
