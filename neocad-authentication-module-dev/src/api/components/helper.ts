import { ForbiddenError } from "@casl/ability";
import { Router } from "express";
import { FilterQuery, Model, Types } from "mongoose";

import { Action } from "../../config/ability";
import { CurrentUser } from "../../config/currentUser";
import { logger } from "../../config/logger";
import { AuthService } from "../../services/auth";
import { CheckIdParam } from "../middleware/checkIdParam";

export interface IComponentRoutes<T> {
	//readonly name: string;
	readonly controller: T;
	readonly router: Router;
	readonly checkIdParam?: CheckIdParam;
	authService: AuthService;

	initRoutes(): void;
}

export interface IComponentController {}

export abstract class AbsComponentBusiness {
	// function hasPermission to check if user has permission to do an action
	hasPermission(action: Action, subject: any, field?: string) {
		ForbiddenError.from(CurrentUser.getInstance().getAbility()!).throwUnlessCan(action, subject, field);
	}
}

export abstract class AbsRepository<T> {
	//protected readonly name: string;
	readonly repo: Model<T>;

	constructor(repo: Model<T>) {
		this.repo = repo;
	}

	createOne(data: any) {
		try {
			const doc = new this.repo(data);
			return doc;
		} catch (error) {
			logger.error(error);
		}
	}

	readAll(filter: FilterQuery<T> = {}) {
		try {
			const docs = this.repo.find(filter);
			return docs;
		} catch (error) {
			logger.error(error);
		}
	}

	read(filter: FilterQuery<T> = {}) {
		try {
			const doc = this.repo.findOne(filter);
			return doc;
		} catch (error) {
			logger.error(error);
		}
	}

	readById(id: string | Types.ObjectId) {
		try {
			const doc = this.repo.findById(id);
			return doc;
		} catch (error) {
			logger.error(error);
		}
	}
}
