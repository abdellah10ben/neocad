"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentBusiness = void 0;
const path_1 = __importDefault(require("path"));
const mongoose_1 = __importDefault(require("mongoose"));
const global_1 = require("../../../config/global");
const http_status_codes_1 = require("http-status-codes");
const customAPIError_1 = __importDefault(require("../../../errors/customAPIError"));
const utility_1 = require("../../../services/utility");
const mission_repository_1 = require("../mission/mission.repository");
const document_repository_1 = require("./document.repository");
const project_repository_1 = require("../project/project.repository");
const document_category_repository_1 = require("./document-category/document-category.repository");
const helper_1 = require("../helper");
class DocumentBusiness extends helper_1.AbsComponentBusiness {
    documentRepo = new document_repository_1.DocumentRepository();
    documentCategoryRepo = new document_category_repository_1.DocumentCategoryRepository();
    missionRepo = new mission_repository_1.MissionRepository();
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
        // handle document added from mission
        const missionId = docData.missionId;
        let mission = null;
        if (missionId) {
            mission = await this.missionRepo.readById(missionId)?.exec();
            if (!mission)
                throw new customAPIError_1.default("Mssion not found", http_status_codes_1.StatusCodes.NOT_FOUND);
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
            newDoc.file_url = `http://localhost:4000/api/documents/${newDoc._id}/` + fileId + path_1.default.extname(filename);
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
    async uploadNewDocVersion(docId, fileData, userId) {
        if (!fileData) {
            throw new customAPIError_1.default("You must select a file", http_status_codes_1.StatusCodes.BAD_REQUEST);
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
                `http://localhost:4000/api/documents/${currDocument._id}/` + fileId + path_1.default.extname(filename);
            currDocument.file_id = fileId;
            currDocument.indice = utility_1.UtilityService.getNextChar(currDocument.indice).toUpperCase();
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
    async getAllDocuments(filter) {
        const { project_id, mission_id } = filter;
        /*if (!project_id && !mission_id) {
            throw new CustomAPIError("You must provide project id or mission id", StatusCodes.BAD_REQUEST);
        }*/
        let docs = null;
        if (project_id) {
            const project = await this.projectRepo.readById(project_id)?.exec();
            if (!project)
                throw new customAPIError_1.default("Project not found", http_status_codes_1.StatusCodes.NOT_FOUND);
            docs = await this.documentRepo.readAll({ project_id: project._id })?.exec();
        }
        else if (mission_id) {
            const mission = await this.missionRepo.readById(mission_id)?.exec();
            if (!mission)
                throw new customAPIError_1.default("Mssion not found", http_status_codes_1.StatusCodes.NOT_FOUND);
            docs = await this.documentRepo.readAll({ mission_id: mission._id })?.exec();
        }
        const res = docs?.filter((doc) => {
            const docFilters = doc.filters;
            return ((!filter.zone || docFilters.zone?._id.toString() === filter.zone) &&
                (!filter.level || docFilters.level?._id.toString() === filter.level) &&
                (!filter.document_category || docFilters.document_category?._id.toString() === filter.document_category));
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
    async getOneDocument(docId) {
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
    async updateDocumentData(docId, docData) {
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
    async addNewDocumentCategory(categoryData) {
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
    async getDocumentsCategories(projectId = "") {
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
    async downloadDocumentFile(docName) {
        const mongoClient = mongoose_1.default.connection.getClient();
        const db = mongoClient.db(global_1.env.DB_NAME);
        const bucket = new mongoose_1.default.mongo.GridFSBucket(db, { bucketName: "documents" });
        const fileId = docName.split(".")[0];
        const fileObjectId = new mongoose_1.default.Types.ObjectId(fileId);
        let downloadStream = bucket.openDownloadStream(fileObjectId);
        return downloadStream;
    }
}
exports.DocumentBusiness = DocumentBusiness;
