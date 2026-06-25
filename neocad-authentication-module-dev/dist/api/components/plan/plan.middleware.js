"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadPlanMiddleware = void 0;
const util_1 = __importDefault(require("util"));
const multer_1 = __importDefault(require("multer"));
const multer_gridfs_storage_1 = require("multer-gridfs-storage");
const customAPIError_1 = __importDefault(require("../../../errors/customAPIError"));
const http_status_codes_1 = require("http-status-codes");
const global_1 = require("../../../config/global");
const ALLOWED_FILES_TYPES = ["image/png", "image/jpeg", "application/pdf"];
const storagePlans = new multer_gridfs_storage_1.GridFsStorage({
    url: global_1.env.MONGO_URI,
    file: (req, file) => {
        return {
            bucketName: "sheets",
            filename: `${Date.now()}-neocad-${file.originalname}`,
        };
    },
});
const fileFilter = (req, file, cb) => {
    if (ALLOWED_FILES_TYPES.indexOf(file.mimetype) >= 0) {
        cb(null, true);
    }
    else {
        cb(new customAPIError_1.default(`File type ${file.mimetype} not allowed`, http_status_codes_1.StatusCodes.BAD_REQUEST));
    }
};
const uploadPlan = (0, multer_1.default)({ storage: storagePlans, fileFilter }).single("file");
exports.uploadPlanMiddleware = util_1.default.promisify(uploadPlan);
