"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
const zod_1 = require("zod");
require("dotenv/config");
const schema = zod_1.z.object({
    PORT: zod_1.z.coerce.number().int().positive().default(3000),
    NODE_ENV: zod_1.z.enum(["development", "test", "production"]).default("development"),
    DATABASE_URL: zod_1.z.string().min(1),
    DIRECT_URL: zod_1.z.string().min(1),
    ALLOWED_ORIGINS: zod_1.z.string().min(1).transform((value) => value.split(",").map((origin) => origin.trim()).filter(Boolean)),
    FRONTEND_URL: zod_1.z.url(),
    JWT_PRIVATE_KEY: zod_1.z.string().min(1),
    JWT_PUBLIC_KEY: zod_1.z.string().min(1),
    ACCESS_TOKEN_TTL_MINUTES: zod_1.z.coerce.number().int().positive().default(15),
    REFRESH_TOKEN_TTL_DAYS: zod_1.z.coerce.number().int().positive().default(7),
    COOKIE_SAME_SITE: zod_1.z.enum(["lax", "none"]).default("lax"),
    UPSTASH_REDIS_REST_URL: zod_1.z.url(),
    UPSTASH_REDIS_REST_TOKEN: zod_1.z.string().min(1),
    RESEND_API_KEY: zod_1.z.string().min(1),
    EMAIL_FROM: zod_1.z.string().min(1),
});
const parsed = schema.safeParse(process.env);
if (!parsed.success) {
    const names = [...new Set(parsed.error.issues.map((issue) => issue.path.join(".")))];
    console.error(`Invalid environment variables: ${names.join(", ")}`);
    process.exit(1);
}
exports.env = parsed.data;
