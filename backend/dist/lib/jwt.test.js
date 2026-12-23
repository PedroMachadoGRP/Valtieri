"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const jwt_1 = require("./jwt");
const user = { id: "11111111-1111-4111-8111-111111111111", email: "a@test.local" };
(0, vitest_1.afterEach)(() => vitest_1.vi.useRealTimers());
(0, vitest_1.describe)("access token", () => {
    (0, vitest_1.it)("verifies a token signed here", async () => {
        const token = await (0, jwt_1.signAccessToken)(user);
        await (0, vitest_1.expect)((0, jwt_1.verifyAccessToken)(token)).resolves.toEqual(user);
    });
    (0, vitest_1.it)("rejects a token whose payload was changed", async () => {
        const [header, payload, signature] = (await (0, jwt_1.signAccessToken)(user)).split(".");
        const original = JSON.parse(Buffer.from(payload, "base64url").toString());
        const forged = Buffer.from(JSON.stringify({ ...original, email: "bad@test.local" }));
        await (0, vitest_1.expect)((0, jwt_1.verifyAccessToken)(`${header}.${forged}.${signature}`)).rejects.toThrow();
    });
    (0, vitest_1.it)("rejects an expired token", async () => {
        const token = await (0, jwt_1.signAccessToken)(user);
        vitest_1.vi.useFakeTimers({ toFake: ["Date"] });
        vitest_1.vi.setSystemTime(Date.now() + 16 * 60 * 1000);
        await (0, vitest_1.expect)((0, jwt_1.verifyAccessToken)(token)).rejects.toThrow();
    });
});
