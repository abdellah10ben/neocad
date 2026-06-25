import { Response } from "express";
import { StatusCodes } from "http-status-codes";
import { logger } from "../config/logger";

async function crashIfUntrustedErrorOrSendResponse(err: any, res: Response | undefined) {
	// Manage unhandledException and unhandledRejection
	const isResponseError = res !== undefined;
	if (!isResponseError) {
		if (err.hasOwnProperty("promise")) {
			// TODO handle unhandled promise here
			await err.promise.catch((val: any) => logger.error(val));
		}

		// TODO restart process(pm2) or exit
		// TODO close db connection on exit
		process.exit(1);
	}

	// Manage trusted errors
	const { statusCode, jsonResponse } = trustedErrorManagement(err);

	return res.status(statusCode).json(jsonResponse);
}

const trustedErrorManagement = (err: any) => {
	let customErrorResponse = {
		// default values
		statusCode: err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR,
		msg: err.message || "Something went wrong, please try again later.",
	};

	// Authentication error (Passport JWT)
	if (err.message === "No auth token") {
		customErrorResponse.msg = "Token error: no token provided";
		customErrorResponse.statusCode = StatusCodes.UNAUTHORIZED;
	}
	if (err.name === "JsonWebTokenError") {
		customErrorResponse.msg = "Token error: " + err.message;
		customErrorResponse.statusCode = StatusCodes.UNAUTHORIZED;
	} else if (err.name === "TokenExpiredError") {
		customErrorResponse.msg = `Token expired at: ${err.expiredAt}`;
		customErrorResponse.statusCode = StatusCodes.UNAUTHORIZED;
	}

	// CASL Forbidden error
	if (err.name === "ForbiddenError") {
		customErrorResponse.msg = `You don't have the right to perform an ${err.action} action on this ${err.subjectType} ${
			err.field ? err.field : ""
		} ressource`;
		customErrorResponse.statusCode = StatusCodes.FORBIDDEN;
	}

	// Check for duplicate/already use value in collection
	if (err.code && err.code === 11000) {
		customErrorResponse.msg = `${Object.keys(err.keyValue)} field: '${Object.values(
			err.keyValue
		)}' is already taken, please provide another value.`;
		customErrorResponse.statusCode = StatusCodes.BAD_REQUEST;
	}

	// handle mongoose schema validation errors
	if (err.name === "ValidationError") {
		// Here we transform the errors object cathed to a string with each errors message
		customErrorResponse.msg = Object.values(err.errors)
			.map((item: any) => item.message)
			.join(", ");
		customErrorResponse.statusCode = StatusCodes.BAD_REQUEST;
	}

	// Cast errors
	if (err.name === "CastError") {
		customErrorResponse.msg = `Invalid ${err.kind}: ` + err.value;
		customErrorResponse.statusCode = StatusCodes.BAD_REQUEST;
	}

	// We get the stack from the error when in development mode to display it
	const stack = process.env.NODE_ENV !== "production" ? err.stack : null;

	const jsonResponse = { success: false, msg: customErrorResponse.msg, stack };
	const statusCode = customErrorResponse.statusCode;

	return { statusCode, jsonResponse };
};

export default crashIfUntrustedErrorOrSendResponse;
