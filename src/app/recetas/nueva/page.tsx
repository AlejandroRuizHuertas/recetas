import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import { RecipeForm } from "@/components/recipe-form";
import { SimpleCover } from "@/components/simple-cover";

export const metadata: Metadata = { title: "Nueva receta" };
export const dynamic = "force-dynamic";

export default async function NewRecipePage() {
  await requireAdmin();
  return (
    <>
      <SimpleCover title="Nueva receta" back={{ href: "/", label: "Índice" }} />
      <main id="contenido" className="form-page">
        <RecipeForm initial={{ title: "", image: null, ingredients: [], steps: [] }} />
      </main>
    </>
  );
}
