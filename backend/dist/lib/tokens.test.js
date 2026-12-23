"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const token_1 = require("./token");
(0, vitest_1.describe)("tokens", () => {
    (0, vitest_1.it)("hashes with sha256 (known vector)", () => {
        (0, vitest_1.expect)((0, token_1.sha256)("abc")).toBe("ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
    });
    (0, vitest_1.it)("generate unique 43-char base64url tokens", () => {
        const a = (0, token_1.generateOpaqueToken)();
        const b = (0, token_1.generateOpaqueToken)();
        (0, vitest_1.expect)(a).toHaveLength(43);
        (0, vitest_1.expect)(a).not.toBe(b);
        (0, vitest_1.expect)(a).toMatch(/^[A-Za-z0-9_-]+$/);
    });
});
