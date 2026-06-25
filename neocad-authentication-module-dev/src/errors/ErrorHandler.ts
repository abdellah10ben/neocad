import { Response } from "express";
import { logger } from "../config/logger";

import crashIfUntrustedErrorOrSendResponse from "./errorManager";

class ErrorHandler {
	handlerError;
	constructor() {
		this.handlerError = async (error: any, responseStream?: Response) => {
			logger.error(error);
			await crashIfUntrustedErrorOrSendResponse(error, responseStream);
		};
	}
}

export default ErrorHandler;
