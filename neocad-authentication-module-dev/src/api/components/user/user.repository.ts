import { AbsRepository } from "../helper";
import User, { IUser } from "./user.model";

export class UserRepository extends AbsRepository<IUser> {
	constructor() {
		super(User);
	}
}
