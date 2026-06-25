import { Handler } from "express";
import { StatusCodes } from "http-status-codes";
import passport from "passport";
import { defineRulesFor } from "../../config/ability";
import { CurrentUser } from "../../config/currentUser";
import CustomAPIError from "../../errors/customAPIError";

const adminAuthMiddleware: Handler = function (req, res, next) {
	passport.authenticate("admin-jwt", function (err, adminUser, info) {
		if (err) return next(err);
		if (!adminUser) {
			if (info) {
				return next(info);
			}
			const authErr = new CustomAPIError("Authentication invalid", StatusCodes.UNAUTHORIZED);
			next(authErr);
		}
		req.user = adminUser;
		CurrentUser.getInstance().setUser(adminUser);
		CurrentUser.getInstance().setAbility(defineRulesFor(adminUser));
		next();
	})(req, res, next);
};

export default adminAuthMiddleware;
