import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getRecipe } from "@/lib/recipes";
import { RecipeForm } from "@/components/recipe-form";
import { SimpleCover } from "@/components/simple-cover";

export const metadata: Metadata = { title: "Editar receta" };
export const dynamic = "force-dynamic";

export default async function EditRecipePage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const recipe = await getRecipe(Number((await params).id));
  if (!recipe) notFound();
  return (
    <>
      <SimpleCover
        title={`Editar «${recipe.title}»`}
        back={{ href: `/recetas/${recipe.id}`, label: recipe.title }}
      />
      <main id="contenido" className="form-page">
        <RecipeForm
          initial={{
            id: recipe.id,
            title: recipe.title,
            image: recipe.image,
            ingredients: recipe.ingredients,
            steps: recipe.steps,
          }}
        />
      </main>
    </>
  );
}
