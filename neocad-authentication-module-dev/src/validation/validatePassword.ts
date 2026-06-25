import { StatusCodes } from "http-status-codes";
import CustomAPIError from "../errors/customAPIError";

/**
 * We check password respect regex pattern
 * @param {string} password
 * @return boolean
 */
function validatePassword(password: string) {
	const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
	const isPasswordGoodFormat = regex.test(password);
	if (!isPasswordGoodFormat)
		throw new CustomAPIError(
			"Password invalid: Your password must have: minimum 8 characters, at least 1 uppercase letter, at least 1 lowercase letter, 1 number and 1 special character(@$!%*?&)",
			StatusCodes.BAD_REQUEST
		);

	return isPasswordGoodFormat;
}

export default validatePassword;
