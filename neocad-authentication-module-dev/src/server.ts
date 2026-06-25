import { config } from "dotenv";
config();

import { createServer, Server as HttpServer } from "http";
import { Application } from "express";

import { env } from "./config/global";
import { connectDB } from "./services/mongo";
import ErrorHandler from "./errors/ErrorHandler";

import { AppInstance } from "./api/app";
import { logger } from "./config/logger";

// Server startup
(async function start() {
	try {
		// connect database
		const connection = await connectDB();

		// init express server
		const app: Application = new AppInstance().app;
		const server: HttpServer = createServer(app);

		// start server
		const PORT = env.PORT || 4000;
		server.listen(PORT, () => logger.info(`Server is running in ${env.NODE_ENV} mode on port ${PORT}`));

		server.on("close", () => {
			// close db conection
			connection.close();
			logger.info("Node server closed");
		});
	} catch (err: any) {
		// call error handler here
		await new ErrorHandler().handlerError(err);
	}
})();
