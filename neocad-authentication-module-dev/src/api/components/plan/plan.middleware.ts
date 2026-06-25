import { Request } from "express";
import util from "util";
import multer, { FileFilterCallback } from "multer";
import { GridFsStorage } from "multer-gridfs-storage";
import CustomAPIError from "../../../errors/customAPIError";
import { StatusCodes } from "http-status-codes";
import { env } from "../../../config/global";

const ALLOWED_FILES_TYPES = ["image/png", "image/jpeg", "application/pdf"];

const storagePlans = new GridFsStorage({
	url: env.MONGO_URI as string,
	file: (req: Request, file) => {
		return {
			bucketName: "sheets",
			filename: `${Date.now()}-neocad-${file.originalname}`,
		};
	},
});

const fileFilter = (req: Request, file: Express.Multer.File, cb: FileFilterCallback) => {
	if (ALLOWED_FILES_TYPES.indexOf(file.mimetype) >= 0) {
		cb(null, true);
	} else {
		cb(new CustomAPIError(`File type ${file.mimetype} not allowed`, StatusCodes.BAD_REQUEST));
	}
};

const uploadPlan = multer({ storage: storagePlans, fileFilter }).single("file");

export const uploadPlanMiddleware = util.promisify(uploadPlan);
