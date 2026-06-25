import { StatusCodes } from "http-status-codes";
import { isValidObjectId } from "mongoose";
import CustomAPIError from "../errors/customAPIError";

/**
 * Check the id to see if it's not empty and it's type objectId
 * @param {string} id
 * @return boolean
 */
function validateIdParam(id: string) {
	let isValid = true;

	if (!id) {
		isValid = false;
		throw new CustomAPIError("Please provide a id", StatusCodes.BAD_REQUEST);
	}

	if (!isValidObjectId(id)) {
		isValid = false;
		throw new CustomAPIError("The provided id is not a valid ObjectId", StatusCodes.BAD_REQUEST);
	}

	return isValid;
}

export default validateIdParam;
