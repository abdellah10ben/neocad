"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const global_1 = require("../config/global");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const logger_1 = require("../config/logger");
mongoose_1.default.set("strictQuery", false);
const admin_repository_1 = require("../api/components/admin/admin.repository");
const neocad_role_repository_1 = require("../api/components/neocad-role/neocad-role.repository");
const role_repository_1 = require("../api/components/role/role.repository");
const project_role_repository_1 = require("../api/components/project-role/project-role.repository");
const company_type_repository_1 = require("../api/components/company/company-type/company-type.repository");
const module_repository_1 = require("../api/components/module/module.repository");
const phase_repository_1 = require("../api/components/phase/phase.repository");
const priority_repository_1 = require("../api/components/priority/priority.repository");
const status_repository_1 = require("../api/components/status/status.repository");
const team_repository_1 = require("../api/components/team/team.repository");
const level_repository_1 = require("../api/components/level/level.repository");
const zone_repository_1 = require("../api/components/zone/zone.repository");
const document_category_repository_1 = require("../api/components/document/document-category/document-category.repository");
mongoose_1.default
    .connect(global_1.env.MONGO_URI)
    .then(() => logger_1.logger.success("Database Connected!"))
    .catch((err) => logger_1.logger.error(err));
const hashedPassword = async () => {
    const password = "Admin75@";
    const salt = await bcryptjs_1.default.genSalt(10);
    const hashedPassword = await bcryptjs_1.default.hash(password, salt);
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
function createZones(levels) {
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
    await new admin_repository_1.AdminUserRepository().repo.deleteMany({});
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
    await new admin_repository_1.AdminUserRepository().repo.insertMany(ADMIN_USERS);
    // Roles
    await new role_repository_1.RoleRepository().repo.deleteMany({});
    await new role_repository_1.RoleRepository().repo.insertMany(ROLES);
    // Neocad roles
    await new neocad_role_repository_1.NeocadRoleRepository().repo.deleteMany({});
    await new neocad_role_repository_1.NeocadRoleRepository().repo.insertMany(NEOCAD_ROLES);
    // Project roles
    await new project_role_repository_1.ProjectRoleRepository().repo.deleteMany({});
    await new project_role_repository_1.ProjectRoleRepository().repo.insertMany(PROJECT_ROLES);
    // Company types
    await new company_type_repository_1.CompanyTypeRepository().repo.deleteMany({});
    await new company_type_repository_1.CompanyTypeRepository().repo.insertMany(COMPANY_TYPES);
    // Modules
    await new module_repository_1.ModuleRepository().repo.deleteMany({});
    await new module_repository_1.ModuleRepository().repo.insertMany(MODULES);
    // Phases
    await new phase_repository_1.PhaseRepository().repo.deleteMany({});
    await new phase_repository_1.PhaseRepository().repo.insertMany(PHASES);
    // Priorities
    await new priority_repository_1.PriorityRepository().repo.deleteMany({});
    await new priority_repository_1.PriorityRepository().repo.insertMany(PRIORITIES);
    // Statuses
    await new status_repository_1.StatusRepository().repo.deleteMany({});
    await new status_repository_1.StatusRepository().repo.insertMany(STATUSES);
    // teams
    await new team_repository_1.TeamRepository().repo.deleteMany({});
    await new team_repository_1.TeamRepository().repo.insertMany(TEAMS);
    // document categories
    await new document_category_repository_1.DocumentCategoryRepository().repo.deleteMany({});
    await new document_category_repository_1.DocumentCategoryRepository().repo.insertMany(DOCUMENTCATEGORIES);
    // levels
    await new level_repository_1.LevelRepository().repo.deleteMany({});
    const levels = await new level_repository_1.LevelRepository().repo.insertMany(LEVELS);
    // zones
    await new zone_repository_1.ZoneRepository().repo.deleteMany({});
    await new zone_repository_1.ZoneRepository().repo.insertMany(createZones(levels));
};
// run the seed function
seedDB()
    .then(() => {
    logger_1.logger.success("Seed done!");
    mongoose_1.default.connection.close();
})
    .catch((err) => {
    logger_1.logger.error("Something went wrong during seed: ", err);
    process.exit(1);
});
