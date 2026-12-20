import "server-only";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { db } from "@/db";
import { users, type User } from "@/db/schema";
import { SESSION_COOKIE, SESSION_MAX_AGE, signSession, verifySession } from "./session-token";

export const ADMIN_USERNAME = "admin";

/** Crea la cuenta admin la primera vez, con la contraseña inicial del entorno. */
export async function ensureAdmin() {
  const existing = await db.query.users.findFirst({ where: eq(users.username, ADMIN_USERNAME) });
  if (existing) return existing;
  const initial = process.env.ADMIN_INITIAL_PASSWORD;
  if (!initial) throw new Error("Falta ADMIN_INITIAL_PASSWORD");
  const [created] = await db
    .insert(users)
    .values({
      username: ADMIN_USERNAME,
      passwordHash: await bcrypt.hash(initial, 12),
      mustChangePassword: true,
    })
    .onConflictDoNothing()
    .returning();
  return created ?? (await db.query.users.findFirst({ where: eq(users.username, ADMIN_USERNAME) }))!;
}

export async function checkPassword(user: User, password: string) {
  return bcrypt.compare(password, user.passwordHash);
}

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 12);
}

export async function startSession(user: User) {
  const token = await signSession({
    userId: user.id,
    version: user.sessionVersion,
    mustChangePassword: user.mustChangePassword,
  });
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.COOKIE_SECURE !== "false" && process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

export async function endSession() {
  const jar = await cookies();
  jar.delete(SESSION_COOKIE);
}

/** Usuario con sesión válida, o null. Comprueba la versión contra la BD. */
export const getCurrentUser = cache(async (): Promise<User | null> => {
  const jar = await cookies();
  const claims = await verifySession(jar.get(SESSION_COOKIE)?.value);
  if (!claims) return null;
  const user = await db.query.users.findFirst({ where: eq(users.id, claims.userId) });
  if (!user || user.sessionVersion !== claims.version) return null;
  return user;
});

/** Para acciones y páginas de admin: exige sesión y contraseña ya cambiada. */
export async function requireAdmin() {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");
  if (user.mustChangePassword) redirect("/cambiar-contrasena");
  return user;
}
