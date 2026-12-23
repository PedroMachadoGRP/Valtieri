import { describe, expect, it } from "vitest";
import { generateOpaqueToken, sha256 } from "./token";

describe("tokens", () => {
    it("hashes with sha256 (known vector)", () => {
        expect(sha256("abc")).toBe("ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad")
    })

    it("generate unique 43-char base64url tokens", () => {
        const a = generateOpaqueToken();
        const b = generateOpaqueToken();
        expect(a).toHaveLength(43)
        expect(a).not.toBe(b)
        expect(a).toMatch(/^[A-Za-z0-9_-]+$/)
    })
})