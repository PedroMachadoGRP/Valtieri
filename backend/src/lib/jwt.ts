import { importPKCS8, importSPKI, jwtVerify, SignJWT } from "jose"
import { env } from "./env";


const decode = (b64: string) => Buffer.from(b64, "base64").toString("utf8");
const privateKey = importPKCS8(decode(env.JWT_PRIVATE_KEY), "RS256");
const publicKey = importSPKI(decode(env.JWT_PUBLIC_KEY), "RS256");

export async function signAccessToken(user: { id: string; email: string }) {
    return new SignJWT({ email: user.email })
        .setProtectedHeader({ alg: "RS256" })
        .setSubject(user.id)
        .setIssuedAt()
        .setExpirationTime(`${env.ACCESS_TOKEN_TTL_MINUTES}m`)
        .sign(await privateKey)
}

export async function verifyAccessToken(token: string) {
    const { payload } = await jwtVerify(token, await publicKey, { algorithms: ["RS256"] })
    return { id: payload.sub as string, email: payload.email as string }
}