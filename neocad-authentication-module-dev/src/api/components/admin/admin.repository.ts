import { AbsRepository } from "../helper";
import AdminUser, { IAdminUser } from "./admin.model";

export class AdminUserRepository extends AbsRepository<IAdminUser> {
	constructor() {
		super(AdminUser);
	}
}
