import mongoose from "mongoose";
import { env } from "../config/global";
import { logger } from "../config/logger";

mongoose.set("strictQuery", false);
//mongoose.set("sanitizeFilter", true);

mongoose.connection.once("open", () => {
	logger.success("Database Connected!");
});

mongoose.connection.on("error", (err: mongoose.Error) => {
	logger.error(`An error occured on the database current connection: ${err}`);
	process.exit(1);
});

mongoose.connection.on("disconnected", async (err: mongoose.Error) => {
	logger.info("Database disconnected!");
	process.exit(0);
});

// Connect the mongodb database
export const connectDB = async () => {
	const conn = await mongoose.connect(env.MONGO_URI!).catch((err: mongoose.Error) => {
		logger.error(`An error occured while trying to connect to the database: ${err}`);
		process.exit(1);
	});

	//console.log(conn.models);

	return conn.connection;
};
