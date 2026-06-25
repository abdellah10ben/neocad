import { TagsRepository } from "./tags.repository";

export class TagsBusiness {
	private readonly tagsRepo: TagsRepository = new TagsRepository();

	constructor() {}

	/**
	 * logic for adding a new tag
	 *
	 * @param data
	 * @returns new created tag
	 */
	async addNewTag(data: any) {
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
	async getOneTagData(id: string) {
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
	async updateTagData(id: string, data: any) {
		const tag = await this.tagsRepo.readById(id)?.exec();

		if (tag) {
			Object.assign(tag, data);
			const updatedTag = await tag.save();

			return updatedTag;
		}
	}
}
