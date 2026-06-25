"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TagsController = void 0;
const http_status_codes_1 = require("http-status-codes");
const tags_business_1 = require("./tags.business");
class TagsController {
    tagsBusiness = new tags_business_1.TagsBusiness();
    /**
     * Add a new tag
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpAddNewTag = async (req, res) => {
        const tag = await this.tagsBusiness.addNewTag(req.body);
        return res.status(http_status_codes_1.StatusCodes.CREATED).json({ success: true, results: tag });
    };
    /**
     * Get all tags
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetAllTags = async (req, res) => {
        const tags = await this.tagsBusiness.getAllTags();
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: tags });
    };
    /**
     * Get one tag
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpGetOneTag = async (req, res) => {
        const { tagId } = req.params;
        const tag = await this.tagsBusiness.getOneTagData(tagId);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: tag });
    };
    /**
     * Update tag data
     *
     * @param req
     * @param res
     * @returns HTTP response
     */
    httpUpdateTagData = async (req, res) => {
        const { tagId } = req.params;
        const tag = await this.tagsBusiness.updateTagData(tagId, req.body);
        return res.status(http_status_codes_1.StatusCodes.OK).json({ success: true, results: tag });
    };
}
exports.TagsController = TagsController;
