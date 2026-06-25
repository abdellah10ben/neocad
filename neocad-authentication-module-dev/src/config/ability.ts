import { AbilityBuilder, AnyMongoAbility, createMongoAbility, Subject } from "@casl/ability";

import { IAdminUser } from "../api/components/admin/admin.model";
import { IUser } from "../api/components/user/user.model";

export enum Action {
	Manage = "manage", // wildcard for any action
	Create = "create",
	Read = "read",
	Update = "update",
	Delete = "delete",
}

export enum Subjects {
	All = "all",
	AdminUser = "AdminUser",
	NeocadRole = "NeocadRole",
	User = "User",
	Role = "Role",
	ProjectRole = "ProjectRole",
	Company = "Company",
	CompanyType = "CompanyType",
	Job = "Job",
	Teams = "Team",
	Phase = "Phase",
	Prospect = "Prospect",
	Priority = "Priority",
	Status = "Status",
	Tags = "Tags",
	Document = "Document",
	DocumentCategory = "DocumentCategory",
	Plan = "Plan",
	Sheet = "Sheet",
	Zone = "Zone",
	Project = "Project",
	ProjectType = "ProjectType",
	Mission = "Mission",
	MissionCategory = "MissionCategory",
	Task = "Task",
	TaskCategory = "TaskCategory",
}

type PossibleAbilities = [Subject];

export function defineRulesFor(user: IUser | IAdminUser) {
	const builder = new AbilityBuilder(createMongoAbility<[Action, PossibleAbilities], AnyMongoAbility>);

	// Admin neocad role
	defineAdminRules(builder, user);

	// User role
	defineUserRules(builder, user);

	// project role
	defineProjectRules(builder, user as IUser);

	return builder.build();
}

// Admin neocad role definition
function defineAdminRules({ can, cannot }: AbilityBuilder<AnyMongoAbility>, user: IUser | IAdminUser) {
	switch (user.role_title) {
		case "neocad_owner":
			can(Action.Manage, Subjects.All);
			break;
	}
}

// User role definition
function defineUserRules({ can, cannot }: AbilityBuilder<AnyMongoAbility>, user: IUser | IAdminUser) {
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
function defineProjectRules({ can, cannot }: AbilityBuilder<AnyMongoAbility>, user: IUser) {
	if (user.project_role_title) {
		switch (user.project_role_title) {
			case "project_owner":
				can(Action.Manage, Subjects.Project);
				break;
		}
	}
}
