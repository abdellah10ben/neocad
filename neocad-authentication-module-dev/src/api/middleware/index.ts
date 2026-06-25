import express, { Application, NextFunction, Request, Response } from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import asyncErrorHandler from "express-async-handler";
import { StatusCodes } from "http-status-codes";

import CustomAPIError from "../../errors/customAPIError";
import ErrorHandler from "../../errors/ErrorHandler";
import "../../services/passport";
import passport from "passport";

/**
 * Init app level middlewares
 *
 * @param app
 */
export function registerAppMiddleware(app: Application): void {
	if (process.env.NODE_ENV === "development") app.use(morgan("tiny"));
	app.use(
		helmet({
			crossOriginResourcePolicy: false,
		})
	);
	app.use(cors({ credentials: true, origin: ["http://localhost:3000", "http://localhost:3001"] }));
	app.use(express.urlencoded({ extended: true }));
	app.use(express.json());
	app.use(cookieParser());
	// setup passport strategies
	app.use(passport.initialize());
}

/**
 * Init express custom error handler
 *
 * @param app
 */
export function registerAppErrorMiddleware(app: Application) {
	process.on("uncaughtException", async (error, origin) => {
		const errObj = {
			origin,
			msg: error.message,
			stack: error.stack,
		};
		await new ErrorHandler().handlerError(errObj);
	});

	process.on("unhandledRejection", async (reason, promise) => {
		const errObj = {
			reason,
			promise,
		};
		await new ErrorHandler().handlerError(errObj);
	});

	// not found routes
	app.use(
		asyncErrorHandler(async (req, res, next) => {
			throw new CustomAPIError(`Not Found: ${req.method} - ${req.originalUrl}`, StatusCodes.NOT_FOUND);
		})
	);

	// custom api error middleware
	app.use(async (err: Error, req: Request, res: Response, next: NextFunction) => {
		await new ErrorHandler().handlerError(err, res);
	});
}
