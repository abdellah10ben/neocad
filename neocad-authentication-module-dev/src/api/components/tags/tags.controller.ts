import { Handler } from "express";
import { StatusCodes } from "http-status-codes";

import { AuthService } from "../../../services/auth";
import { TagsBusiness } from "./tags.business";

export class TagsController {
	private readonly tagsBusiness: TagsBusiness = new TagsBusiness();

	/**
	 * Add a new tag
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpAddNewTag: Handler = async (req, res) => {
		const tag = await this.tagsBusiness.addNewTag(req.body);

		return res.status(StatusCodes.CREATED).json({ success: true, results: tag });
	};

	/**
	 * Get all tags
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetAllTags: Handler = async (req, res) => {
		const tags = await this.tagsBusiness.getAllTags();

		return res.status(StatusCodes.OK).json({ success: true, results: tags });
	};

	/**
	 * Get one tag
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpGetOneTag: Handler = async (req, res) => {
		const { tagId } = req.params;

		const tag = await this.tagsBusiness.getOneTagData(tagId);

		return res.status(StatusCodes.OK).json({ success: true, results: tag });
	};

	/**
	 * Update tag data
	 *
	 * @param req
	 * @param res
	 * @returns HTTP response
	 */
	httpUpdateTagData: Handler = async (req, res) => {
		const { tagId } = req.params;

		const tag = await this.tagsBusiness.updateTagData(tagId, req.body);

		return res.status(StatusCodes.OK).json({ success: true, results: tag });
	};
}
