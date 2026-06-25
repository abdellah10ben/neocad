"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdministrativeDocumentBusiness = void 0;
const path_1 = __importDefault(require("path"));
const mongoose_1 = __importDefault(require("mongoose"));
const global_1 = require("../../../config/global");
const http_status_codes_1 = require("http-status-codes");
const customAPIError_1 = __importDefault(require("../../../errors/customAPIError"));
const project_repository_1 = require("../project/project.repository");
const helper_1 = require("../helper");
const administrative_repository_1 = require("./administrative.repository");
class AdministrativeDocumentBusiness extends helper_1.AbsComponentBusiness {
    administrativeDocRepo = new administrative_repository_1.AdministrativeDocumentRepository();
    projectRepo = new project_repository_1.ProjectRepository();
    /**
     *
     * @param docData
     * @param fileData
     * @returns new created document
     */
    async addNewDocument(docData, fileData) {
        if (!fileData) {
            throw new customAPIError_1.default("You must select a file", http_status_codes_1.StatusCodes.BAD_REQUEST);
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
                `http://localhost:4000/api/administrative-docs/${newDoc._id}/` + fileId + path_1.default.extname(filename);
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
    async getAllDocuments(filter) {
        const { project_id } = filter;
        if (!project_id) {
            throw new customAPIError_1.default("You must provide project id", http_status_codes_1.StatusCodes.BAD_REQUEST);
        }
        let docs = null;
        if (project_id) {
            const project = await this.projectRepo.readById(project_id)?.exec();
            if (!project)
                throw new customAPIError_1.default("Project not found", http_status_codes_1.StatusCodes.NOT_FOUND);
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
    async getOneDocument(docId) {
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
    async updateDocumentData(docId, docData) {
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
    async downloadDocumentFile(docName) {
        const mongoClient = mongoose_1.default.connection.getClient();
        const db = mongoClient.db(global_1.env.DB_NAME);
        const bucket = new mongoose_1.default.mongo.GridFSBucket(db, { bucketName: "administrativedocuments" });
        const fileId = docName.split(".")[0];
        const fileObjectId = new mongoose_1.default.Types.ObjectId(fileId);
        let downloadStream = bucket.openDownloadStream(fileObjectId);
        return downloadStream;
    }
}
exports.AdministrativeDocumentBusiness = AdministrativeDocumentBusiness;
