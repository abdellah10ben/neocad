import { AnyMongoAbility } from "@casl/ability";
import { IAdminUser } from "../../src/api/components/admin/admin.model";
import { IUser } from "../../src/api/components/user/user.model";

declare global {
	namespace Express {
		interface User extends IUser, IAdminUser {}
		interface Request {
			ability?: AnyMongoAbility | null;
		}
	}
}
