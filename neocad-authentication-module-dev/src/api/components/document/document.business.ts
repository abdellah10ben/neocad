import path from "path";
import mongoose from "mongoose";
import { env } from "../../../config/global";
import { StatusCodes } from "http-status-codes";
import CustomAPIError from "../../../errors/customAPIError";

import { UtilityService } from "../../../services/utility";
import { MissionRepository } from "../mission/mission.repository";
import { DocumentRepository } from "./document.repository";
import { ProjectRepository } from "../project/project.repository";
import { DocumentCategoryRepository } from "./document-category/document-category.repository";
import { AbsComponentBusiness } from "../helper";

export class DocumentBusiness extends AbsComponentBusiness {
	private readonly documentRepo: DocumentRepository = new DocumentRepository();
	private readonly documentCategoryRepo: DocumentCategoryRepository = new DocumentCategoryRepository();
	private readonly missionRepo: MissionRepository = new MissionRepository();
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

		// handle document added from mission
		const missionId = docData.missionId;
		let mission = null;
		if (missionId) {
			mission = await this.missionRepo.readById(missionId)?.exec();
			if (!mission) throw new CustomAPIError("Mssion not found", StatusCodes.NOT_FOUND);

			docData.mission_id = mission._id;
			docData.project_id = mission.project_id;
		}

		const { id: fileId, filename, uploadDate } = fileData;

		const dataToSave = {
			...docData,
			name: fileData.originalname,
		};

		// create document
		const newDoc = this.documentRepo.createOne({ ...dataToSave, file_id: fileId });

		// set newDoc file data
		if (newDoc) {
			newDoc.file_url = `http://localhost:4000/api/documents/${newDoc._id}/` + fileId + path.extname(filename);
			await newDoc?.save();
		}

		return newDoc;
	}

	/**
	 * logic for uploading new document version
	 *
	 * @param docId
	 * @param fileData
	 * @param userId
	 * @returns new document version
	 */
	async uploadNewDocVersion(docId: string, fileData: any, userId: any) {
		if (!fileData) {
			throw new CustomAPIError("You must select a file", StatusCodes.BAD_REQUEST);
		}

		const currDocument = await this.documentRepo.readById(docId)?.exec();

		const { id: fileId, filename } = fileData;

		if (currDocument) {
			// add old document to versions array
			const oldDoc = {
				name: currDocument.name,
				file_url: currDocument.file_url,
				file_id: currDocument.file_id,
				indice: currDocument.indice,
				emitter: currDocument.filters.emitter,
				createdAt: currDocument.createdAt,
			};
			currDocument.versions.push(oldDoc);

			// overwrite document data
			currDocument.name = fileData.originalname || currDocument.name;
			currDocument.file_url =
				`http://localhost:4000/api/documents/${currDocument._id}/` + fileId + path.extname(filename);
			currDocument.file_id = fileId;
			currDocument.indice = UtilityService.getNextChar(currDocument.indice).toUpperCase();
			currDocument.filters.emitter = userId;

			const newDoc = await currDocument?.save();
			return newDoc;
		}
	}

	/**
	 * logic to get all documents by project id or mission id
	 *
	 * @param projectId
	 * @param missionId
	 * @param filter
	 * @returns documents
	 */
	async getAllDocuments(filter: any) {
		const { project_id, mission_id } = filter;
		/*if (!project_id && !mission_id) {
			throw new CustomAPIError("You must provide project id or mission id", StatusCodes.BAD_REQUEST);
		}*/

		let docs = null;
		if (project_id) {
			const project = await this.projectRepo.readById(project_id)?.exec();
			if (!project) throw new CustomAPIError("Project not found", StatusCodes.NOT_FOUND);

			docs = await this.documentRepo.readAll({ project_id: project._id })?.exec();
		} else if (mission_id) {
			const mission = await this.missionRepo.readById(mission_id)?.exec();
			if (!mission) throw new CustomAPIError("Mssion not found", StatusCodes.NOT_FOUND);

			docs = await this.documentRepo.readAll({ mission_id: mission._id })?.exec();
		}

		const res = docs?.filter((doc) => {
			const docFilters = doc.filters;
			return (
				(!filter.zone || docFilters.zone?._id.toString() === filter.zone) &&
				(!filter.level || docFilters.level?._id.toString() === filter.level) &&
				(!filter.document_category || docFilters.document_category?._id.toString() === filter.document_category)
			);
		});

		/* if (filter.zone && filter.level) {
			const res = docs?.filter((doc) => {
				if (doc.zone && doc.level) {
					return doc.zone?._id.toString() === filter.zone && doc.level?._id.toString() === filter.level;
				}
			});

			return res;
		} */

		return res;
	}

	/**
	 * logic to get one document data
	 *
	 * @param docId
	 * @returns document data
	 */
	async getOneDocument(docId: string) {
		const doc = await this.documentRepo.readById(docId)?.exec();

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
		const doc = await this.documentRepo.readById(docId)?.exec();

		if (doc) {
			Object.assign(doc, docData);
			const updatedDoc = await doc.save();

			return updatedDoc;
		}
	}

	/**
	 * logic to add a new document category
	 *
	 * @param categoryData
	 * @returns new created document category
	 */
	async addNewDocumentCategory(categoryData: any) {
		const newCategory = this.documentCategoryRepo.createOne(categoryData);
		await newCategory?.save();

		return newCategory;
	}

	/**
	 * logic for getting document categories
	 *
	 * @param projectId
	 * @returns document categories
	 */
	async getDocumentsCategories(projectId: string = "") {
		// TODO check project id here

		const categories = await this.documentCategoryRepo.readAll({})?.exec();

		return categories;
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
		const bucket = new mongoose.mongo.GridFSBucket(db, { bucketName: "documents" });

		const fileId = docName.split(".")[0];
		const fileObjectId = new mongoose.Types.ObjectId(fileId);
		let downloadStream = bucket.openDownloadStream(fileObjectId);

		return downloadStream;
	}
}
