"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AbsRepository = exports.AbsComponentBusiness = void 0;
const ability_1 = require("@casl/ability");
const currentUser_1 = require("../../config/currentUser");
const logger_1 = require("../../config/logger");
class AbsComponentBusiness {
    // function hasPermission to check if user has permission to do an action
    hasPermission(action, subject, field) {
        ability_1.ForbiddenError.from(currentUser_1.CurrentUser.getInstance().getAbility()).throwUnlessCan(action, subject, field);
    }
}
exports.AbsComponentBusiness = AbsComponentBusiness;
class AbsRepository {
    //protected readonly name: string;
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    createOne(data) {
        try {
            const doc = new this.repo(data);
            return doc;
        }
        catch (error) {
            logger_1.logger.error(error);
        }
    }
    readAll(filter = {}) {
        try {
            const docs = this.repo.find(filter);
            return docs;
        }
        catch (error) {
            logger_1.logger.error(error);
        }
    }
    read(filter = {}) {
        try {
            const doc = this.repo.findOne(filter);
            return doc;
        }
        catch (error) {
            logger_1.logger.error(error);
        }
    }
    readById(id) {
        try {
            const doc = this.repo.findById(id);
            return doc;
        }
        catch (error) {
            logger_1.logger.error(error);
        }
    }
}
exports.AbsRepository = AbsRepository;
