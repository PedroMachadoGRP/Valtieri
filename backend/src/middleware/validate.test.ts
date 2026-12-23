import { moneySchema } from "../schemas/common";
import type { Request, Response } from "express";
import { describe, expect, it, vi } from "vitest"
import z, { ZodError } from "zod";
import { validate } from "./validate";

const schema = z.object({ amount: moneySchema });

function run(body: unknown) {
    const req = { body } as Request;
    const next = vi.fn();
    validate({ body: schema })(req, {} as Response, next);
    return { req, next }
}

describe("validate", () => {
    it("strips unknown fields such as a forged userId", () => {
        const { req, next } = run({ amount: 10, userId: "forged" });
        expect(req.body).toEqual({ amount: 10 });
        expect(next).toHaveBeenCalled();
    })

    it("rejects a negative amount", () => {
        const { next } = run({ amount: -5 });
        expect(next.mock.calls[0][0]).toBeInstanceOf(ZodError);
    })

    it("rejects an amount with 3 decimals", () => {
        const { next } = run({ amount: 10.123 });
        expect(next.mock.calls[0][0]).toBeInstanceOf(ZodError);
    })

        it("accepts an amount with 2 decimals", () => {
        const { next } = run({ amount: 10.12 });
        expect(next).toHaveBeenCalledWith();
    })
})