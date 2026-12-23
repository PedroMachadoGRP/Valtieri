"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cookieBase = void 0;
exports.setAuthCookies = setAuthCookies;
exports.clearAuthCookies = clearAuthCookies;
const env_1 = require("./env");
exports.cookieBase = {
    httpOnly: true,
    secure: env_1.env.NODE_ENV === "production" || env_1.env.COOKIE_SAME_SITE === "none",
    sameSite: env_1.env.COOKIE_SAME_SITE,
};
const ACCESS_MAX_AGE_MS = env_1.env.ACCESS_TOKEN_TTL_MINUTES * 60 * 1000;
const REFRESH_MAX_AGE_MS = env_1.env.REFRESH_TOKEN_TTL_DAYS * 24 * 60 * 60 * 1000;
function setAuthCookies(res, accessToken, refreshToken) {
    res.cookie("access_token", accessToken, { ...exports.cookieBase, path: "/", maxAge: ACCESS_MAX_AGE_MS });
    res.cookie("refresh_token", refreshToken, { ...exports.cookieBase, path: "/auth", maxAge: REFRESH_MAX_AGE_MS });
}
function clearAuthCookies(res) {
    res.clearCookie("access_token", { ...exports.cookieBase, path: "/" });
    res.clearCookie("refresh_token", { ...exports.cookieBase, path: "/auth" });
}
