import express from "express"
import cors from "cors"
import helmet from "helmet"
import { env } from "./config/env"
import cookieParser from "cookie-parser"
import { errorHandler, notFoundHandler } from "./middleware/errorHandler"
import router from "./routes"
import { apiLimiter } from "./middleware/rateLimiter"

export function createApp() {
    const app = express();
    app.disable("x-powered-by");
    app.set("trust proxu", 1);
    app.use(helmet());
    app.use(cors({
        origin(origin, callback) {
            if (!origin || env.ALLOWED_ORIGINS.includes(origin)) return callback(null, true);
            callback(null, false)
        },
        credentials: true,
        allowedHeaders: ["Content-Type", "x-csrf-token"],
    }))
    app.use(cookieParser())
    app.use(express.json({ limit: "10kb" }));
    app.use(apiLimiter)
    app.use(router);
    app.use(notFoundHandler);
    app.use(errorHandler);
    return app;
}