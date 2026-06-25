import mongoose from "mongoose";
import { env } from "../config/global";
import bcrypt from "bcryptjs";
import { logger } from "../config/logger";

mongoose.set("strictQuery", false);

import { AdminUserRepository } from "../api/components/admin/admin.repository";
import { NeocadRoleRepository } from "../api/components/neocad-role/neocad-role.repository";
import { RoleRepository } from "../api/components/role/role.repository";
import { ProjectRoleRepository } from "../api/components/project-role/project-role.repository";
import { CompanyTypeRepository } from "../api/components/company/company-type/company-type.repository";
import { ModuleRepository } from "../api/components/module/module.repository";
import { PhaseRepository } from "../api/components/phase/phase.repository";
import { PriorityRepository } from "../api/components/priority/priority.repository";
import { StatusRepository } from "../api/components/status/status.repository";
import { JobRepository } from "../api/components/job/job.repository";
import { TeamRepository } from "../api/components/team/team.repository";
import { LevelRepository } from "../api/components/level/level.repository";
import { ZoneRepository } from "../api/components/zone/zone.repository";
import { DocumentCategoryRepository } from "../api/components/document/document-category/document-category.repository";

import { ILevel } from "../api/components/level/level.model";

mongoose
	.connect(env.MONGO_URI!)
	.then(() => logger.success("Database Connected!"))
	.catch((err: any) => logger.error(err));

const hashedPassword = async () => {
	const password = "Admin75@";
	const salt = await bcrypt.genSalt(10);
	const hashedPassword = await bcrypt.hash(password, salt);
	return hashedPassword;
};

const NEOCAD_ROLES = [
	{ name: "neocad_owner", position: 1 },
	{ name: "neocad_admin", position: 2 },
	{ name: "neocad_member", position: 3 },
];
const ROLES = [
	{ name: "Propriétaire de compte", position: 1 },
	{ name: "Administrateur", position: 2 },
	{ name: "Membre", position: 3 },
	{ name: "Invité", position: 4 },
];
const PROJECT_ROLES = [
	{ name: "admin", position: 1 },
	{ name: "editor", position: 2 },
	{ name: "user", position: 3 },
	{ name: "client", position: 4 },
];
const COMPANY_TYPES = [
	{ name: "entreprise générale" },
	{ name: "sous-traitant" },
	{ name: "co-traitant" },
	{ name: "autre" },
];
const MODULES = [{ name: "chantier" }, { name: "formulaires" }, { name: "planning" }];
const PHASES = [{ name: "conception" }, { name: "construction" }, { name: "maintenance" }];
const PRIORITIES = [
	{ name: "priority-1", position: 1 },
	{ name: "priority-2", position: 2 },
	{ name: "priority-3", position: 3 },
	{ name: "priority-4", position: 4 },
	{ name: "priority-5", position: 5 },
];
const STATUSES = [
	{ name: "started", type: "project" },
	{ name: "done", type: "project" },
	{ name: "validated", type: "project" },
	{ name: "delivered", type: "project" },
	// ==================== //
	{ name: "todo", type: "mission" },
	{ name: "done", type: "mission" },
	{ name: "validated", type: "mission" },
	{ name: "overdue", type: "mission" },
	// ==================== //
	{ name: "todo", type: "task" },
	{ name: "done", type: "task" },
	{ name: "validated", type: "task" },
	{ name: "contested", type: "task" },
];
const TEAMS = [
	{
		name: "Peinture",
	},
	{
		name: "CFF",
	},
	{
		name: "CLO",
	},
	{
		name: "Plomberie",
	},
];
const DOCUMENTCATEGORIES = [
	{
		name: "PLN",
	},
	{
		name: "PV",
	},
	{
		name: "REP",
	},
	{
		name: "SCH",
	},
	{
		name: "SPS",
	},
	{
		name: "SYN",
	},
	{
		name: "TAB",
	},
	{
		name: "FER",
	},
];

function createLevels() {
	let res = [];
	for (let i = 0; i < 11; i++) {
		res.push({
			name: `${i}`,
		});
	}
	return res;
}
const LEVELS = createLevels();
function createZones(levels: ILevel[]) {
	let res = [];
	for (let j = 0; j < levels.length; j++) {
		for (let i = 0; i < 11; i++) {
			res.push({
				name: `${i}`,
				level: levels[j]._id,
			});
		}
	}
	return res;
}

const seedDB = async () => {
	// Admin user
	await new AdminUserRepository().repo.deleteMany({});
	const ADMIN_USERS = [
		{
			firstname: "Admin",
			lastname: "Neocad",
			email: "admin@neocad.fr",
			password: await hashedPassword(),
			role_title: "neocad_owner",
			status: "isActive",
		},
	];
	await new AdminUserRepository().repo.insertMany(ADMIN_USERS);

	// Roles
	await new RoleRepository().repo.deleteMany({});
	await new RoleRepository().repo.insertMany(ROLES);

	// Neocad roles
	await new NeocadRoleRepository().repo.deleteMany({});
	await new NeocadRoleRepository().repo.insertMany(NEOCAD_ROLES);

	// Project roles
	await new ProjectRoleRepository().repo.deleteMany({});
	await new ProjectRoleRepository().repo.insertMany(PROJECT_ROLES);

	// Company types
	await new CompanyTypeRepository().repo.deleteMany({});
	await new CompanyTypeRepository().repo.insertMany(COMPANY_TYPES);

	// Modules
	await new ModuleRepository().repo.deleteMany({});
	await new ModuleRepository().repo.insertMany(MODULES);

	// Phases
	await new PhaseRepository().repo.deleteMany({});
	await new PhaseRepository().repo.insertMany(PHASES);

	// Priorities
	await new PriorityRepository().repo.deleteMany({});
	await new PriorityRepository().repo.insertMany(PRIORITIES);

	// Statuses
	await new StatusRepository().repo.deleteMany({});
	await new StatusRepository().repo.insertMany(STATUSES);

	// teams
	await new TeamRepository().repo.deleteMany({});
	await new TeamRepository().repo.insertMany(TEAMS);

	// document categories
	await new DocumentCategoryRepository().repo.deleteMany({});
	await new DocumentCategoryRepository().repo.insertMany(DOCUMENTCATEGORIES);

	// levels
	await new LevelRepository().repo.deleteMany({});
	const levels = await new LevelRepository().repo.insertMany(LEVELS);

	// zones
	await new ZoneRepository().repo.deleteMany({});
	await new ZoneRepository().repo.insertMany(createZones(levels));
};

// run the seed function
seedDB()
	.then(() => {
		logger.success("Seed done!");

		mongoose.connection.close();
	})
	.catch((err) => {
		logger.error("Something went wrong during seed: ", err);
		process.exit(1);
	});
