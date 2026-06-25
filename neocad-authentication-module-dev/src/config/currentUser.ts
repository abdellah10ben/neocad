import { AnyMongoAbility } from "@casl/ability";

import { IAdminUser } from "../api/components/admin/admin.model";
import { IUser } from "../api/components/user/user.model";

export class CurrentUser {
	private static instance: CurrentUser;
	private user: IUser | IAdminUser | any;
	private ability: AnyMongoAbility | null | undefined;

	private constructor() {}

	public static getInstance(): CurrentUser {
		if (!CurrentUser.instance) {
			CurrentUser.instance = new CurrentUser();
		}
		return CurrentUser.instance;
	}

	public setUser(user: IUser | IAdminUser | any) {
		this.user = user;
	}

	public getUser() {
		return this.user;
	}

	public setAbility(ability: AnyMongoAbility | null | undefined) {
		this.ability = ability;
	}

	public getAbility() {
		return this.ability;
	}
}
