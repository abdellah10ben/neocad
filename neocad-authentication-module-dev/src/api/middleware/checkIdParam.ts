import { StatusCodes } from "http-status-codes";
import { RequestParamHandler } from "express";
import { Model } from "mongoose";
import CustomAPIError from "../../errors/customAPIError";
import validateIdParam from "../../validation/validateIdParam";

import { AdminUserRepository } from "../components/admin/admin.repository";
import { UserRepository } from "../components/user/user.repository";
import { CompanyRepository } from "../components/company/company.repository";
import { ProspectRepository } from "../components/prospect/prospect.repository";
import { PlanRepository } from "../components/plan/plan.repository";
import { SheetRepository } from "../components/plan/sheet/sheet.repository";
import { DocumentRepository } from "../components/document/document.repository";
import { ProjectRepository } from "../components/project/project.repository";
import { MissionRepository } from "../components/mission/mission.repository";
import { TaskRepository } from "../components/task/task.repository";
import { JobRepository } from "../components/job/job.repository";
import { PhaseRepository } from "../components/phase/phase.repository";
import { TeamRepository } from "../components/team/team.repository";
import { AdministrativeDocumentRepository } from "../components/administrative/administrative.repository";
import { LotRepository } from "../components/lot/lot.repository";

export class CheckIdParam {
	name: string | undefined;
	repo: Model<any> | undefined;

	constructor(name?: string, repo?: Model<any>) {
		this.name = name;
		this.repo = repo;
	}

	checkId: RequestParamHandler = async (req, res, next, id, paramName) => {
		// set the repo based on the name
		switch (paramName) {
			case "adminUserId":
				this.repo = new AdminUserRepository().repo;
				break;
			case "userId":
				this.repo = new UserRepository().repo;
				break;
			case "companyId":
				this.repo = new CompanyRepository().repo;
				break;
			case "jobId":
				this.repo = new JobRepository().repo;
				break;
			case "teamId":
				this.repo = new TeamRepository().repo;
				break;
			case "prospectId":
				this.repo = new ProspectRepository().repo;
				break;
			case "phaseId":
				this.repo = new PhaseRepository().repo;
				break;
			case "lotId":
				this.repo = new LotRepository().repo;
				break;
			case "planId":
				this.repo = new PlanRepository().repo;
				break;
			case "sheetId":
				this.repo = new SheetRepository().repo;
				break;
			case "docId":
				this.repo = new DocumentRepository().repo;
				break;
			case "administrativeDocId":
				this.repo = new AdministrativeDocumentRepository().repo;
				break;
			case "projectId":
				this.repo = new ProjectRepository().repo;
				break;
			case "missionId":
				this.repo = new MissionRepository().repo;
				break;
			case "taskId":
				this.repo = new TaskRepository().repo;
				break;
			default:
				return next(new CustomAPIError("No repository associated with this name"));
		}

		// check if the id is valid
		validateIdParam(id);

		// check if exists in the database
		const exists = await this.repo.findById(id);
		if (!exists) {
			return next(
				new CustomAPIError(
					`${this.repo.modelName} not found in the database with the id : ${id}`,
					StatusCodes.NOT_FOUND
				)
			);
		}

		return next();
	};
}
