import { Handler } from "express";
import { StatusCodes } from "http-status-codes";

import { DocumentBusiness } from "./document.business";

export class DocumentController {
	private readonly documentBusiness: DocumentBusiness = new DocumentBusiness();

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
		const docData = {
			...req.body,
			filters: { ...req.body.filters, emitter: req.body.filters.emitter ? req.body.filters.emitter : user?._id },
		};

		const newDoc = await this.documentBusiness.addNewDocument(docData, fileData);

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

		const docs = await this.documentBusiness.getAllDocuments(filter);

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
		const { docId } = req.params;

		const doc = await this.documentBusiness.getOneDocument(docId);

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
		const { docId } = req.params;

		const doc = await this.documentBusiness.updateDocumentData(docId, req.body);

		return res.status(StatusCodes.OK).json({ success: true, results: doc });
	};

	/**
	 * Upload new document version
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpUploadNewDocVersion: Handler = async (req, res) => {
		const userId = req.user?._id;
		const { docId } = req.params;
		const fileData = { ...req.file };

		const doc = await this.documentBusiness.uploadNewDocVersion(docId, fileData, userId);

		return res.status(StatusCodes.OK).json({ success: true, results: doc });
	};

	/**
	 * Add a new document category
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpAddNewDocumentCategory: Handler = async (req, res) => {
		const docCategoryData = { ...req.body };

		const newDocCategory = await this.documentBusiness.addNewDocumentCategory(docCategoryData);

		return res.status(StatusCodes.CREATED).json({ success: true, results: newDocCategory });
	};

	/**
	 * Get documents categories
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetDocumentsCategories: Handler = async (req, res) => {
		// TODO retrieve project id
		const categories = await this.documentBusiness.getDocumentsCategories();

		return res.status(StatusCodes.OK).json({ success: true, results: categories });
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

		const downloadStream = await this.documentBusiness.downloadDocumentFile(fileName);

		const chunks: Buffer[] = [];
		downloadStream.on("data", function (data) {
			chunks.push(data);
			//return res.status(StatusCodes.OK).write(data);
		});

		downloadStream.on("error", function (err) {
			return res.status(StatusCodes.NOT_FOUND).json({ success: false, msg: err.message });
		});

		downloadStream.on("end", () => {
			const buffer = Buffer.concat(chunks);
			const base64 = buffer.toString("base64");
			return res.json(base64);
			//return res.end();
		});
	};
}
