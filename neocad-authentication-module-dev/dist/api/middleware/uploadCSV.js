"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseCSVMiddleware = exports.uploadCSV = void 0;
const multer_1 = __importDefault(require("multer"));
const csv_parse_1 = require("csv-parse");
const stream_1 = require("stream");
const http_status_codes_1 = require("http-status-codes");
const customAPIError_1 = __importDefault(require("../../errors/customAPIError"));
exports.uploadCSV = (0, multer_1.default)({
    fileFilter: (req, file, cb) => {
        if (file.mimetype === "text/csv") {
            cb(null, true);
        }
        else {
            cb(new customAPIError_1.default("File type not allowed. Only accept .csv file", http_status_codes_1.StatusCodes.BAD_REQUEST));
        }
    },
}).single("file");
// express middleware for parsing the csv file upload with multer
// the file is not saved in memory but directly parsed from req.file
const parseCSVMiddleware = (req, res, next) => {
    const results = [];
    if (req.file) {
        const stream = stream_1.Readable.from(req.file.buffer);
        stream
            .pipe((0, csv_parse_1.parse)({ columns: true, skip_empty_lines: true }))
            .on("data", (data) => results.push(data))
            .on("error", (err) => next(err))
            .on("end", () => {
            // add the parsed data to the request object
            req.body = results;
            next();
        });
    }
};
exports.parseCSVMiddleware = parseCSVMiddleware;
