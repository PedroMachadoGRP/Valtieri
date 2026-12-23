"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createApp = createApp;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const env_1 = require("./config/env");
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const errorHandler_1 = require("./middleware/errorHandler");
const routes_1 = __importDefault(require("./routes"));
const rateLimiter_1 = require("./middleware/rateLimiter");
function createApp() {
    const app = (0, express_1.default)();
    app.disable("x-powered-by");
    app.set("trust proxu", 1);
    app.use((0, helmet_1.default)());
    app.use((0, cors_1.default)({
        origin(origin, callback) {
            if (!origin || env_1.env.ALLOWED_ORIGINS.includes(origin))
                return callback(null, true);
            callback(null, false);
        },
        credentials: true,
        allowedHeaders: ["Content-Type", "x-csrf-token"],
    }));
    app.use((0, cookie_parser_1.default)());
    app.use(express_1.default.json({ limit: "10kb" }));
    app.use(rateLimiter_1.apiLimiter);
    app.use(routes_1.default);
    app.use(errorHandler_1.notFoundHandler);
    app.use(errorHandler_1.errorHandler);
    return app;
}
