import path from "path";
import mongoose from "mongoose";
import { env } from "../../../config/global";
import { StatusCodes } from "http-status-codes";
import CustomAPIError from "../../../errors/customAPIError";

import { ProjectRepository } from "../project/project.repository";
import { AbsComponentBusiness } from "../helper";
import { AdministrativeDocumentRepository } from "./administrative.repository";

export class AdministrativeDocumentBusiness extends AbsComponentBusiness {
	private readonly administrativeDocRepo: AdministrativeDocumentRepository = new AdministrativeDocumentRepository();
	private readonly projectRepo: ProjectRepository = new ProjectRepository();

	/**
	 *
	 * @param docData
	 * @param fileData
	 * @returns new created document
	 */
	async addNewDocument(docData: any, fileData: any) {
		if (!fileData) {
			throw new CustomAPIError("You must select a file", StatusCodes.BAD_REQUEST);
		}

		const { id: fileId, filename, uploadDate } = fileData;

		const dataToSave = {
			...docData,
			name: fileData.originalname,
		};

		// create document
		const newDoc = this.administrativeDocRepo.createOne({ ...dataToSave, file_id: fileId });

		// set newDoc file data
		if (newDoc) {
			newDoc.file_url =
				`http://localhost:4000/api/administrative-docs/${newDoc._id}/` + fileId + path.extname(filename);
			await newDoc?.save();
		}

		return newDoc;
	}

	/**
	 * logic to get all documents by project id or mission id
	 *
	 * @param projectId
	 * @param filter
	 * @returns documents
	 */
	async getAllDocuments(filter: any) {
		const { project_id } = filter;
		if (!project_id) {
			throw new CustomAPIError("You must provide project id", StatusCodes.BAD_REQUEST);
		}

		let docs = null;
		if (project_id) {
			const project = await this.projectRepo.readById(project_id)?.exec();
			if (!project) throw new CustomAPIError("Project not found", StatusCodes.NOT_FOUND);

			docs = await this.administrativeDocRepo.readAll(filter)?.exec();
		}

		return docs;
	}

	/**
	 * logic to get one document data
	 *
	 * @param docId
	 * @returns document data
	 */
	async getOneDocument(docId: string) {
		const doc = await this.administrativeDocRepo.readById(docId)?.exec();

		return doc;
	}

	/**
	 * logic to update document data
	 *
	 * @param docId
	 * @param docData
	 * @returns updated document
	 */
	async updateDocumentData(docId: string, docData: any) {
		const doc = await this.administrativeDocRepo.readById(docId)?.exec();

		if (doc) {
			Object.assign(doc, docData);
			const updatedDoc = await doc.save();

			return updatedDoc;
		}
	}

	/**
	 * logic to download document file
	 *
	 * @param docName
	 * @returns download stream
	 */
	async downloadDocumentFile(docName: string) {
		const mongoClient = mongoose.connection.getClient();
		const db = mongoClient.db(env.DB_NAME);
		const bucket = new mongoose.mongo.GridFSBucket(db, { bucketName: "administrativedocuments" });

		const fileId = docName.split(".")[0];
		const fileObjectId = new mongoose.Types.ObjectId(fileId);
		let downloadStream = bucket.openDownloadStream(fileObjectId);

		return downloadStream;
	}
}
