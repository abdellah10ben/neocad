import express, { Application } from "express";
import { initExpressApp } from "./express";

export class AppInstance {
	private readonly _app: Application = express();

	// constructor
	public constructor() {
		// init express here
		initExpressApp(this._app);
	}

	/**
	 * App instance getter
	 *
	 * @returns {Application} Return Express app
	 */
	public get app(): Application {
		return this._app;
	}
}
