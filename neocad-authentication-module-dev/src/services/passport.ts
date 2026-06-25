import passport from "passport";
import { ExtractJwt, Strategy as JwtStrategy } from "passport-jwt";
import { AdminUserRepository } from "../api/components/admin/admin.repository";
import { UserRepository } from "../api/components/user/user.repository";

const options = {
	jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
	secretOrKey: process.env.JWT_TOKEN_SECRET,
};

passport.use(
	"client-jwt",
	new JwtStrategy(options, async (payload, done) => {
		try {
			const user = await new UserRepository().read({ _id: payload.userId })?.select("-password").exec();
			if (!user) {
				return done(null, false);
			}

			return done(null, user);
		} catch (err) {
			return done(err, false);
		}
	})
);
passport.use(
	"admin-jwt",
	new JwtStrategy(options, async (payload, done) => {
		try {
			const user: any = await new AdminUserRepository().read({ _id: payload.userId })?.select("-password").exec();
			if (!user) {
				return done(null, false);
			}

			return done(null, user);
		} catch (err) {
			return done(err, false);
		}
	})
);

export default passport;
