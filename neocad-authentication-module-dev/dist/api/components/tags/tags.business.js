"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TagsBusiness = void 0;
const tags_repository_1 = require("./tags.repository");
class TagsBusiness {
    tagsRepo = new tags_repository_1.TagsRepository();
    constructor() { }
    /**
     * logic for adding a new tag
     *
     * @param data
     * @returns new created tag
     */
    async addNewTag(data) {
        const newTag = this.tagsRepo.createOne(data);
        await newTag?.save();
        return newTag;
    }
    /**
     * logic for getting all tags
     *
     * @returns all tags
     */
    async getAllTags() {
        const tags = await this.tagsRepo.readAll()?.lean().exec();
        return tags;
    }
    /**
     * logic for getting one tag data
     *
     * @param id
     * @returns tag data
     */
    async getOneTagData(id) {
        const tag = await this.tagsRepo.readById(id)?.lean().exec();
        return tag;
    }
    /**
     * logic for updating tag data
     *
     * @param id
     * @param data
     * @returns updated tag data
     */
    async updateTagData(id, data) {
        const tag = await this.tagsRepo.readById(id)?.exec();
        if (tag) {
            Object.assign(tag, data);
            const updatedTag = await tag.save();
            return updatedTag;
        }
    }
}
exports.TagsBusiness = TagsBusiness;
