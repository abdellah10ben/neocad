import { Handler } from "express";
import { StatusCodes } from "http-status-codes";
import passport from "passport";
import { defineRulesFor } from "../../config/ability";
import { CurrentUser } from "../../config/currentUser";
import CustomAPIError from "../../errors/customAPIError";

const adminAuthMiddleware: Handler = function (req, res, next) {
	passport.authenticate("client-jwt", function (err, user, info) {
		if (err) return next(err);
		if (!user) {
			if (info) {
				return next(info);
			}
			const authErr = new CustomAPIError("Authentication invalid", StatusCodes.UNAUTHORIZED);
			next(authErr);
		}

		req.user = user;
		CurrentUser.getInstance().setUser(user);
		CurrentUser.getInstance().setAbility(defineRulesFor(user));
		next();
	})(req, res, next);
};

export default adminAuthMiddleware;
