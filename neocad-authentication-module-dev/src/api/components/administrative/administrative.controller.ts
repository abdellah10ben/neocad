import { Handler } from "express";
import { StatusCodes } from "http-status-codes";
import { AdministrativeDocumentBusiness } from "./administrative.business";

export class AdministrativeDocumentController {
	private readonly administrativeDocumentBusiness: AdministrativeDocumentBusiness =
		new AdministrativeDocumentBusiness();

	/**
	 * Add a new document
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpAddNewDocument: Handler = async (req, res) => {
		const user = req.user;
		const fileData = { ...req.file };
		const docData = { ...req.body, upload_by: user?._id };

		const newDoc = await this.administrativeDocumentBusiness.addNewDocument(docData, fileData);

		return res.status(StatusCodes.CREATED).json({ success: true, results: newDoc });
	};

	/**
	 *
	 * Get all documents by project id or mission id query
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetAllDocuments: Handler = async (req, res) => {
		const filter = req.query;

		const docs = await this.administrativeDocumentBusiness.getAllDocuments(filter);

		return res.status(StatusCodes.OK).json({ success: true, results: docs });
	};

	/**
	 * Get one document data
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetOneDocument: Handler = async (req, res) => {
		const { administrativeDocId: docId } = req.params;

		const doc = await this.administrativeDocumentBusiness.getOneDocument(docId);

		return res.status(StatusCodes.OK).json({ success: true, results: doc });
	};

	/**
	 * Update document data
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpUpdateDocumentData: Handler = async (req, res) => {
		const { administrativeDocId: docId } = req.params;

		const doc = await this.administrativeDocumentBusiness.updateDocumentData(docId, req.body);

		return res.status(StatusCodes.OK).json({ success: true, results: doc });
	};

	/**
	 * Download document file
	 *
	 * @param req
	 * @param res
	 * @return HTTP response
	 */
	httpDownloadDocFile: Handler = async (req, res) => {
		const { fileName } = req.params;

		const downloadStream = await this.administrativeDocumentBusiness.downloadDocumentFile(fileName);

		downloadStream.on("data", function (data) {
			return res.status(StatusCodes.OK).write(data);
		});

		downloadStream.on("error", function (err) {
			return res.status(StatusCodes.NOT_FOUND).json({ success: false, msg: err.message });
		});

		downloadStream.on("end", () => {
			return res.end();
		});
	};
}
