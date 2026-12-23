import { afterEach, describe, expect, it, vi } from "vitest"
import { signAccessToken, verifyAccessToken } from "./jwt";

const user = { id: "11111111-1111-4111-8111-111111111111", email: "a@test.local" }

afterEach(() => vi.useRealTimers());

describe("access token", () => {
    it("verifies a token signed here", async () => {
        const token = await signAccessToken(user);
        await expect(verifyAccessToken(token)).resolves.toEqual(user)
    });

    it("rejects a token whose payload was changed", async () => {
        const [header, payload, signature] = (await signAccessToken(user)).split(".");
        const original = JSON.parse(Buffer.from(payload, "base64url").toString());
        const forged = Buffer.from(JSON.stringify({ ...original, email: "bad@test.local" }))

        await expect(verifyAccessToken(`${header}.${forged}.${signature}`)).rejects.toThrow();
    });

    it("rejects an expired token", async () => {
        const token = await signAccessToken(user);
        vi.useFakeTimers({ toFake: ["Date"] });
        vi.setSystemTime(Date.now() + 16 * 60 * 1000);

        await expect(verifyAccessToken(token)).rejects.toThrow();
    })
})