"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiLimiter = exports.recoveryLimiter = exports.registaerLimiter = exports.loginLimiter = void 0;
exports.ratelimit = ratelimit;
const errors_1 = require("@/lib/errors");
const redis_1 = require("@/lib/redis");
const ratelimit_1 = require("@upstash/ratelimit");
function ratelimit({ name, limit, window, failClosed = false }) {
    const limiter = new ratelimit_1.Ratelimit({
        redis: redis_1.redis,
        limiter: ratelimit_1.Ratelimit.slidingWindow(limit, window),
        prefix: `rateLimit:${name}`
    });
    return async (req, res, next) => {
        let result;
        try {
            result = await limiter.limit(req.ip ?? "unknown");
        }
        catch (error) {
            console.error(`Rate limiter ${name} is unavailable:`, error);
            if (failClosed) {
                return next(new errors_1.AppError(503, "SERVICE_UNAVAILABLE", "Serviço temporariamente indisponível. Tente novamente."));
            }
            return next();
        }
        if (result.success)
            return next();
        const retryAfterSeconds = Math.max(1, Math.ceil((result.reset - Date.now()) / 1000));
        res.set("Retry-after", String(retryAfterSeconds));
        next(new errors_1.AppError(429, "RATE_LIMITED", "Muitas tentativas. Tente novamente em alguns instantes."));
    };
}
exports.loginLimiter = ratelimit({ name: "login", limit: 5, window: "1 m", failClosed: true });
exports.registaerLimiter = ratelimit({ name: "register", limit: 10, window: "1 h", failClosed: true });
exports.recoveryLimiter = ratelimit({ name: "recovery", limit: 3, window: "15 m", failClosed: true });
exports.apiLimiter = ratelimit({ name: "api", limit: 100, window: "1 m" });
