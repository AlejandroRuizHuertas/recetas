// Firma y verificación del token de sesión. Sin dependencias de servidor para
// poder usarse también desde proxy.ts.
import { jwtVerify, SignJWT } from "jose";

export const SESSION_COOKIE = "recetario_sesion";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 30;

export type SessionClaims = {
  userId: number;
  version: number;
  mustChangePassword: boolean;
};

function secretKey() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("SESSION_SECRET debe tener al menos 32 caracteres");
  }
  return new TextEncoder().encode(secret);
}

export async function signSession(claims: SessionClaims) {
  return new SignJWT({ v: claims.version, mcp: claims.mustChangePassword })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(String(claims.userId))
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE}s`)
    .sign(secretKey());
}

export async function verifySession(token: string | undefined): Promise<SessionClaims | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey(), { algorithms: ["HS256"] });
    const userId = Number(payload.sub);
    if (!Number.isInteger(userId)) return null;
    return {
      userId,
      version: Number(payload.v),
      mustChangePassword: payload.mcp === true,
    };
  } catch {
    return null;
  }
}
