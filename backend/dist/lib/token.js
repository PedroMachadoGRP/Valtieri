"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateOpaqueToken = generateOpaqueToken;
exports.sha256 = sha256;
const node_crypto_1 = require("node:crypto");
function generateOpaqueToken() {
    return (0, node_crypto_1.randomBytes)(32).toString("base64url");
}
function sha256(value) {
    return (0, node_crypto_1.createHash)("sha256").update(value).digest("hex");
}
