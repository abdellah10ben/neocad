"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.initExpressApp = void 0;
const middleware_1 = require("./middleware");
const components_1 = require("./components");
/**
 * Init app routes
 *
 * @param {Application} app
 */
function initExpressApp(app) {
    const prefix = "/api";
    // register app level middleware
    (0, middleware_1.registerAppMiddleware)(app);
    app.get(prefix, async (req, res) => {
        return res.send("Api is working!");
    });
    // register api routes
    const apiRoutes = (0, components_1.registerApiRoutes)();
    app.use(prefix, apiRoutes);
    // register error routes
    (0, middleware_1.registerAppErrorMiddleware)(app);
}
exports.initExpressApp = initExpressApp;
