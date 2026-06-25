import { Application, Request, Response } from "express";
import { registerAppErrorMiddleware, registerAppMiddleware } from "./middleware";
import { registerApiRoutes } from "./components";
/**
 * Init app routes
 *
 * @param {Application} app
 */
export function initExpressApp(app: Application): void {
	const prefix = "/api";

	// register app level middleware
	registerAppMiddleware(app);

	app.get(prefix, async (req: Request, res: Response) => {
		return res.send("Api is working!");
	});

	// register api routes
	const apiRoutes = registerApiRoutes();
	app.use(prefix, apiRoutes);

	// register error routes
	registerAppErrorMiddleware(app);
}
