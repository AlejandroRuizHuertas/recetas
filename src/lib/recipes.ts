import "server-only";
import { asc, eq, ilike } from "drizzle-orm";
import { db } from "@/db";
import { recipes } from "@/db/schema";
import { normalizeForSearch } from "./text";

export async function listRecipes(query?: string) {
  const q = query ? normalizeForSearch(query) : "";
  const escaped = q.replace(/[\\%_]/g, (c) => `\\${c}`);
  return db
    .select({ id: recipes.id, title: recipes.title, image: recipes.image })
    .from(recipes)
    .where(q ? ilike(recipes.searchTitle, `%${escaped}%`) : undefined)
    .orderBy(asc(recipes.searchTitle), asc(recipes.id));
}

export async function countRecipes() {
  return db.$count(recipes);
}

export async function getRecipe(id: number) {
  if (!Number.isInteger(id) || id <= 0) return undefined;
  return db.query.recipes.findFirst({ where: eq(recipes.id, id) });
}
