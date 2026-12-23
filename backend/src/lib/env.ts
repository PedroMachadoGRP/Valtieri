import { z } from "zod";
import "dotenv/config"
const schema = z.object({
    PORT: z.coerce.number().int().positive().default(3000),
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    DATABASE_URL: z.string().min(1),
    DIRECT_URL: z.string().min(1),
    ALLOWED_ORIGINS: z.string().min(1).transform((value) => value.split(",").map((origin) => origin.trim()).filter(Boolean)
    ),
    FRONTEND_URL: z.url(),
    JWT_PRIVATE_KEY: z.string().min(1),
    JWT_PUBLIC_KEY: z.string().min(1),
    ACCESS_TOKEN_TTL_MINUTES: z.coerce.number().int().positive().default(15),
    REFRESH_TOKEN_TTL_DAYS: z.coerce.number().int().positive().default(7),
    COOKIE_SAME_SITE: z.enum(["lax", "none"]).default("lax"),
    UPSTASH_REDIS_REST_URL: z.url(),
    UPSTASH_REDIS_REST_TOKEN: z.string().min(1),
    RESEND_API_KEY: z.string().min(1),
    EMAIL_FROM: z.string().min(1),
});

const parsed = schema.safeParse(process.env);

if (!parsed.success) {
    const names = [...new Set(parsed.error.issues.map((issue) => issue.path.join(".")))];
    console.error(`Invalid environment variables: ${names.join(", ")}`);
    process.exit(1);

}

export const env = parsed.data;