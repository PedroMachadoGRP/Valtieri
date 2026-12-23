"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const node_crypto_1 = require("node:crypto");
const { privateKey, publicKey } = (0, node_crypto_1.generateKeyPairSync)("rsa", {
    modulusLength: 2048,
    privateKeyEncoding: { type: "pkcs8", format: "pem" },
    publicKeyEncoding: { type: "spki", format: "pem" }
});
const toBase64 = (value) => Buffer.from(value).toString("base64");
Object.assign(process.env, {
    NODE_ENV: "test",
    DATABASE_URL: "postgresql://user:pass@localhost:5432/test",
    DIRECT_URL: "postgresql://user:pass@localhost:5432/test",
    ALLOWED_ORIGINS: "http://localhost:3000",
    FRONTEND_URL: "http://localhost:3000",
    JWT_PRIVATE_KEY: toBase64(privateKey),
    JWT_PUBLIC_KEY: toBase64(publicKey),
    ACCESS_TOKEN_TTL_MINUTES: "15",
    REFRESH_TOKEN_TTL_DAYS: "7",
    COOKIE_SAME_SITE: "lax",
    UPSTASH_REDIS_REST_URL: "https://example.upstash.io",
    UPSTASH_REDIS_REST_TOKEN: "test-token",
    RESEND_API_KEY: "re_test",
    EMAIL_FROM: "test@example.com",
});
