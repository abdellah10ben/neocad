// Here we create a custom Error class so that we can send the error code to the errors handlers

class CustomAPIError extends Error {
	statusCode: number | undefined;
	constructor(message: string, status?: number) {
		super(message);
		this.statusCode = status;
	}
}

export default CustomAPIError;
