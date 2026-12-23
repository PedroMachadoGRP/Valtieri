import { CookieOptions, Response } from "express";
import { env } from "./env";


export const cookieBase: CookieOptions = {
    httpOnly: true,
    secure: env.NODE_ENV === "production" || env.COOKIE_SAME_SITE === "none",
    sameSite: env.COOKIE_SAME_SITE,
}

const ACCESS_MAX_AGE_MS = env.ACCESS_TOKEN_TTL_MINUTES * 60 * 1000;
const REFRESH_MAX_AGE_MS = env.REFRESH_TOKEN_TTL_DAYS * 24 * 60 * 60 * 1000

export function setAuthCookies(res: Response, accessToken: string, refreshToken: string) {
    res.cookie("access_token", accessToken, { ...cookieBase, path: "/", maxAge: ACCESS_MAX_AGE_MS })
    res.cookie("refresh_token", refreshToken, { ...cookieBase, path: "/auth", maxAge: REFRESH_MAX_AGE_MS })
}

export function clearAuthCookies(res: Response) {
    res.clearCookie("access_token", { ...cookieBase, path: "/" })
    res.clearCookie("refresh_token", { ...cookieBase, path: "/auth" });
}