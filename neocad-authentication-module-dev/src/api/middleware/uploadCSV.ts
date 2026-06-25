import multer from "multer";
import { parse } from "csv-parse";
import { Handler } from "express";
import { Readable } from "stream";
import { StatusCodes } from "http-status-codes";
import CustomAPIError from "../../errors/customAPIError";

export const uploadCSV = multer({
	fileFilter: (req, file, cb) => {
		if (file.mimetype === "text/csv") {
			cb(null, true);
		} else {
			cb(new CustomAPIError("File type not allowed. Only accept .csv file", StatusCodes.BAD_REQUEST));
		}
	},
}).single("file");

// express middleware for parsing the csv file upload with multer
// the file is not saved in memory but directly parsed from req.file
export const parseCSVMiddleware: Handler = (req, res, next) => {
	const results: any[] = [];

	if (req.file) {
		const stream = Readable.from(req.file.buffer);

		stream
			.pipe(parse({ columns: true, skip_empty_lines: true }))
			.on("data", (data) => results.push(data))
			.on("error", (err) => next(err))
			.on("end", () => {
				// add the parsed data to the request object
				req.body = results;
				next();
			});
	}
};
