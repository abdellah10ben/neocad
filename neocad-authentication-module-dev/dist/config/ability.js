"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.defineRulesFor = exports.Subjects = exports.Action = void 0;
const ability_1 = require("@casl/ability");
var Action;
(function (Action) {
    Action["Manage"] = "manage";
    Action["Create"] = "create";
    Action["Read"] = "read";
    Action["Update"] = "update";
    Action["Delete"] = "delete";
})(Action = exports.Action || (exports.Action = {}));
var Subjects;
(function (Subjects) {
    Subjects["All"] = "all";
    Subjects["AdminUser"] = "AdminUser";
    Subjects["NeocadRole"] = "NeocadRole";
    Subjects["User"] = "User";
    Subjects["Role"] = "Role";
    Subjects["ProjectRole"] = "ProjectRole";
    Subjects["Company"] = "Company";
    Subjects["CompanyType"] = "CompanyType";
    Subjects["Job"] = "Job";
    Subjects["Teams"] = "Team";
    Subjects["Phase"] = "Phase";
    Subjects["Prospect"] = "Prospect";
    Subjects["Priority"] = "Priority";
    Subjects["Status"] = "Status";
    Subjects["Tags"] = "Tags";
    Subjects["Document"] = "Document";
    Subjects["DocumentCategory"] = "DocumentCategory";
    Subjects["Plan"] = "Plan";
    Subjects["Sheet"] = "Sheet";
    Subjects["Zone"] = "Zone";
    Subjects["Project"] = "Project";
    Subjects["ProjectType"] = "ProjectType";
    Subjects["Mission"] = "Mission";
    Subjects["MissionCategory"] = "MissionCategory";
    Subjects["Task"] = "Task";
    Subjects["TaskCategory"] = "TaskCategory";
})(Subjects = exports.Subjects || (exports.Subjects = {}));
function defineRulesFor(user) {
    const builder = new ability_1.AbilityBuilder((ability_1.createMongoAbility));
    // Admin neocad role
    defineAdminRules(builder, user);
    // User role
    defineUserRules(builder, user);
    // project role
    defineProjectRules(builder, user);
    return builder.build();
}
exports.defineRulesFor = defineRulesFor;
// Admin neocad role definition
function defineAdminRules({ can, cannot }, user) {
    switch (user.role_title) {
        case "neocad_owner":
            can(Action.Manage, Subjects.All);
            break;
    }
}
// User role definition
function defineUserRules({ can, cannot }, user) {
    switch (user.role_title) {
        case "account_owner":
            can(Action.Manage, Subjects.All);
            break;
        case "account_admin":
            can(Action.Manage, Subjects.All);
            break;
        case "account_member":
            can(Action.Read, Subjects.All);
            can(Action.Update, Subjects.User, { _id: user._id });
            break;
    }
}
// Project role definition
function defineProjectRules({ can, cannot }, user) {
    if (user.project_role_title) {
        switch (user.project_role_title) {
            case "project_owner":
                can(Action.Manage, Subjects.Project);
                break;
        }
    }
}
