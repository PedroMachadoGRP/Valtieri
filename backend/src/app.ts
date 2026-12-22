import express from "express"
import cors from "cors"
import helmet from "helmet"
import { env } from "./config/env"
import routes from "./routes"
import { errorHandler, notFoundHandler } from "./middleware/errorHandler"
import router from "./routes"

export function createApp() {
    const app = express();
    app.use(express.json({limit : "10kb"}));
    app.use(router);
    app.use(notFoundHandler);
    app.use(errorHandler);
    return app;
}