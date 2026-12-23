"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("../schemas/common");
const vitest_1 = require("vitest");
const zod_1 = __importStar(require("zod"));
const validate_1 = require("./validate");
const schema = zod_1.default.object({ amount: common_1.moneySchema });
function run(body) {
    const req = { body };
    const next = vitest_1.vi.fn();
    (0, validate_1.validate)({ body: schema })(req, {}, next);
    return { req, next };
}
(0, vitest_1.describe)("validate", () => {
    (0, vitest_1.it)("strips unknown fields such as a forged userId", () => {
        const { req, next } = run({ amount: 10, userId: "forged" });
        (0, vitest_1.expect)(req.body).toEqual({ amount: 10 });
        (0, vitest_1.expect)(next).toHaveBeenCalled();
    });
    (0, vitest_1.it)("rejects a negative amount", () => {
        const { next } = run({ amount: -5 });
        (0, vitest_1.expect)(next.mock.calls[0][0]).toBeInstanceOf(zod_1.ZodError);
    });
    (0, vitest_1.it)("rejects an amount with 3 decimals", () => {
        const { next } = run({ amount: 10.123 });
        (0, vitest_1.expect)(next.mock.calls[0][0]).toBeInstanceOf(zod_1.ZodError);
    });
    (0, vitest_1.it)("accepts an amount with 2 decimals", () => {
        const { next } = run({ amount: 10.12 });
        (0, vitest_1.expect)(next).toHaveBeenCalledWith();
    });
});
