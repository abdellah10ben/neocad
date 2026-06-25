"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const global_1 = require("../config/global");
const logger_1 = require("../config/logger");
mongoose_1.default.set("strictQuery", false);
//mongoose.set("sanitizeFilter", true);
mongoose_1.default.connection.once("open", () => {
    logger_1.logger.success("Database Connected!");
});
mongoose_1.default.connection.on("error", (err) => {
    logger_1.logger.error(`An error occured on the database current connection: ${err}`);
    process.exit(1);
});
mongoose_1.default.connection.on("disconnected", async (err) => {
    logger_1.logger.info("Database disconnected!");
    process.exit(0);
});
// Connect the mongodb database
const connectDB = async () => {
    const conn = await mongoose_1.default.connect(global_1.env.MONGO_URI).catch((err) => {
        logger_1.logger.error(`An error occured while trying to connect to the database: ${err}`);
        process.exit(1);
    });
    //console.log(conn.models);
    return conn.connection;
};
exports.connectDB = connectDB;
