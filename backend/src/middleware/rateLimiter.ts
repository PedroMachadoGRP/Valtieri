import { AppError } from "@/lib/errors";
import { redis } from "@/lib/redis";
import { Ratelimit } from "@upstash/ratelimit"
import { RequestHandler } from "express";

type Window = Parameters<typeof Ratelimit.slidingWindow>[1]

type RatelimitOptions = {
    name: string;
    limit: number;
    window: Window
    failClosed?: boolean
};

export function ratelimit({ name, limit, window, failClosed = false }: RatelimitOptions): RequestHandler {
    const limiter = new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(limit, window),
        prefix: `rateLimit:${name}`
    });

    return async (req, res, next) => {
        let result: Awaited<ReturnType<typeof limiter.limit>>
        try {
            result = await limiter.limit(req.ip ?? "unknown");
        } catch (error) {
            console.error(`Rate limiter ${name} is unavailable:`, error);
            if (failClosed) {
                return next(
                    new AppError(503, "SERVICE_UNAVAILABLE", "Serviço temporariamente indisponível. Tente novamente.")
                )
            }
            return next()
        }

        if (result.success) return next();

        const retryAfterSeconds = Math.max(1, Math.ceil((result.reset - Date.now()) / 1000));
        res.set("Retry-after", String(retryAfterSeconds));
        next(new AppError(429, "RATE_LIMITED", "Muitas tentativas. Tente novamente em alguns instantes."));
    }
}

export const loginLimiter = ratelimit({ name: "login", limit: 5, window: "1 m", failClosed: true });
export const registaerLimiter = ratelimit({ name: "register", limit: 10, window: "1 h", failClosed: true });
export const recoveryLimiter = ratelimit({ name: "recovery", limit: 3, window: "15 m", failClosed: true });
export const apiLimiter = ratelimit({ name: "api", limit: 100, window: "1 m" });