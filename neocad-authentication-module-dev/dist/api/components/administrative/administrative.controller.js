"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdministrativeDocumentController = void 0;
const http_status_codes_1 = require("http-status-codes");
const administrative_business_1 = require("./administrative.business");
class AdministrativeDocumentController {
    administrativeDocumentBusiness = new administrative_business_1.AdministrativeDocumentBusiness();
    /**
     * Add a new document
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddNewDocument = async (req, res) => {
        const user = req.user;
        const fileData = { ...req.file };
        const docData = { ...req.body, upload_by: user?._id };
        const newDoc = await this.administrativeDocumentBusiness.addNewDocument(docData, fileData);
        return res.status(http_status_codes_1.StatusCodes.CREATED).json({ success: true, results: newDoc });
    };
    /**
     *
     * Get all documents by project id or mission id query
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetAllDocuments = async (req, res) => {
        const filter = req.query;
        const docs = await this.administrativeDocumentBusiness.getAllDocuments(filter);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: docs });
    };
    /**
     * Get one document data
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetOneDocument = async (req, res) => {
        const { administrativeDocId: docId } = req.params;
        const doc = await this.administrativeDocumentBusiness.getOneDocument(docId);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: doc });
    };
    /**
     * Update document data
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpUpdateDocumentData = async (req, res) => {
        const { administrativeDocId: docId } = req.params;
        const doc = await this.administrativeDocumentBusiness.updateDocumentData(docId, req.body);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: doc });
    };
    /**
     * Download document file
     *
     * @param req
     * @param res
     * @return HTTP response
     */
    httpDownloadDocFile = async (req, res) => {
        const { fileName } = req.params;
        const downloadStream = await this.administrativeDocumentBusiness.downloadDocumentFile(fileName);
        downloadStream.on("data", function (data) {
            return res.status(http_status_codes_1.StatusCodes.OK).write(data);
        });
        downloadStream.on("error", function (err) {
            return res.status(http_status_codes_1.StatusCodes.NOT_FOUND).json({ success: false, msg: err.message });
        });
        downloadStream.on("end", () => {
            return res.end();
        });
    };
}
exports.AdministrativeDocumentController = AdministrativeDocumentController;
