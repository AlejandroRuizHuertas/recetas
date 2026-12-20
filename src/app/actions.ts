"use server";

import { eq, sql } from "drizzle-orm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { recipes, users } from "@/db/schema";
import {
  checkPassword,
  endSession,
  ensureAdmin,
  getCurrentUser,
  hashPassword,
  requireAdmin,
  startSession,
} from "@/lib/auth";
import { deleteImage, ImageError, saveImage } from "@/lib/images";
import { clearFailures, isThrottled, recordFailure } from "@/lib/login-throttle";
import { cleanLines, normalizeForSearch } from "@/lib/text";

export type FormState = { error?: string; fieldErrors?: Record<string, string> } | undefined;

async function clientKey() {
  const h = await headers();
  return h.get("cf-connecting-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
}

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const key = await clientKey();

  if (isThrottled(key)) {
    return { error: "Demasiados intentos fallidos. Espera 15 minutos y vuelve a probar." };
  }
  if (!username || !password) {
    return { error: "Escribe el usuario y la contraseña." };
  }

  await ensureAdmin();
  const user = await db.query.users.findFirst({ where: eq(users.username, username) });
  if (!user || !(await checkPassword(user, password))) {
    recordFailure(key);
    return { error: "Usuario o contraseña incorrectos." };
  }

  clearFailures(key);
  await startSession(user);
  redirect(user.mustChangePassword ? "/cambiar-contrasena" : "/");
}

export async function logout() {
  await endSession();
  redirect("/");
}

export async function changePassword(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");

  const current = String(formData.get("current") ?? "");
  const next = String(formData.get("next") ?? "");
  const confirm = String(formData.get("confirm") ?? "");

  if (!(await checkPassword(user, current))) {
    return { fieldErrors: { current: "La contraseña actual no es correcta." } };
  }
  if (next.length < 10) {
    return { fieldErrors: { next: "Usa al menos 10 caracteres." } };
  }
  if (next === current) {
    return { fieldErrors: { next: "La nueva contraseña debe ser distinta de la actual." } };
  }
  if (next !== confirm) {
    return { fieldErrors: { confirm: "Las dos contraseñas no coinciden." } };
  }

  const [updated] = await db
    .update(users)
    .set({
      passwordHash: await hashPassword(next),
      mustChangePassword: false,
      sessionVersion: sql`${users.sessionVersion} + 1`,
    })
    .where(eq(users.id, user.id))
    .returning();
  await startSession(updated);
  redirect("/");
}

function parseRecipe(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim().replace(/\s+/g, " ");
  const ingredients = cleanLines(formData.getAll("ingredient"));
  const steps = cleanLines(formData.getAll("step"));
  const fieldErrors: Record<string, string> = {};
  if (!title) fieldErrors.title = "La receta necesita un título.";
  else if (title.length > 160) fieldErrors.title = "El título es demasiado largo (máximo 160 caracteres).";
  return { title, ingredients, steps, fieldErrors };
}

function uploadedFile(formData: FormData) {
  const file = formData.get("image");
  return file instanceof File && file.size > 0 ? file : null;
}

export async function saveRecipe(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const idValue = formData.get("id");
  const id = idValue ? Number(idValue) : null;
  const { title, ingredients, steps, fieldErrors } = parseRecipe(formData);
  if (Object.keys(fieldErrors).length) return { fieldErrors };

  const existing = id ? await db.query.recipes.findFirst({ where: eq(recipes.id, id) }) : null;
  if (id && !existing) return { error: "Esta receta ya no existe." };

  let image = existing?.image ?? null;
  const file = uploadedFile(formData);
  let newImage: string | null = null;
  try {
    if (file) newImage = await saveImage(file);
  } catch (error) {
    if (error instanceof ImageError) return { fieldErrors: { image: error.message } };
    throw error;
  }
  const removeImage = formData.get("removeImage") === "1";
  const previousImage = image;
  if (newImage) image = newImage;
  else if (removeImage) image = null;

  const values = { title, searchTitle: normalizeForSearch(title), image, ingredients, steps };
  let savedId: number;
  if (existing) {
    await db.update(recipes).set({ ...values, updatedAt: new Date() }).where(eq(recipes.id, existing.id));
    savedId = existing.id;
  } else {
    const [created] = await db.insert(recipes).values(values).returning({ id: recipes.id });
    savedId = created.id;
  }
  if (previousImage && previousImage !== image) await deleteImage(previousImage);

  revalidatePath("/");
  revalidatePath(`/recetas/${savedId}`);
  redirect(`/recetas/${savedId}`);
}

export async function deleteRecipe(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  const [deleted] = await db.delete(recipes).where(eq(recipes.id, id)).returning();
  if (deleted) await deleteImage(deleted.image);
  revalidatePath("/");
  redirect("/");
}
