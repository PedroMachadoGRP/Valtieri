"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.signAccessToken = signAccessToken;
exports.verifyAccessToken = verifyAccessToken;
const jose_1 = require("jose");
const env_1 = require("./env");
const decode = (b64) => Buffer.from(b64, "base64").toString("utf8");
const privateKey = (0, jose_1.importPKCS8)(decode(env_1.env.JWT_PRIVATE_KEY), "RS256");
const publicKey = (0, jose_1.importSPKI)(decode(env_1.env.JWT_PUBLIC_KEY), "RS256");
async function signAccessToken(user) {
    return new jose_1.SignJWT({ email: user.email })
        .setProtectedHeader({ alg: "RS256" })
        .setSubject(user.id)
        .setIssuedAt()
        .setExpirationTime(`${env_1.env.ACCESS_TOKEN_TTL_MINUTES}m`)
        .sign(await privateKey);
}
async function verifyAccessToken(token) {
    const { payload } = await (0, jose_1.jwtVerify)(token, await publicKey, { algorithms: ["RS256"] });
    return { id: payload.sub, email: payload.email };
}
