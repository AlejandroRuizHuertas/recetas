import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getRecipe } from "@/lib/recipes";
import { DeleteRecipe } from "@/components/delete-recipe";
import { ArrowLeftIcon, PencilIcon } from "@/components/icons";
import { RecipeImage } from "@/components/recipe-image";
import { SiteFoot } from "@/components/site-foot";
import { Steps, WakeLockSwitch } from "@/components/steps";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const recipe = await getRecipe(Number((await params).id));
  return { title: recipe?.title ?? "Receta no encontrada" };
}

export default async function RecipePage({ params }: Props) {
  const id = Number((await params).id);
  const [recipe, user] = await Promise.all([getRecipe(id), getCurrentUser()]);
  if (!recipe) notFound();
  const isAdmin = !!user && !user.mustChangePassword;

  return (
    <>
      <header className="cover on-red">
        <div className="cover-inner">
          <div className="running-head">
            <Link href="/" className="back-link">
              <ArrowLeftIcon size={18} />
              Índice
            </Link>
          </div>
          <h1 className="recipe-title">{recipe.title}</h1>
          <div className="recipe-tags">
            <span>
              {recipe.ingredients.length} {recipe.ingredients.length === 1 ? "ingrediente" : "ingredientes"} ·{" "}
              {recipe.steps.length} {recipe.steps.length === 1 ? "paso" : "pasos"}
            </span>
          </div>
          {isAdmin && (
            <div className="admin-bar">
              <Link href={`/recetas/${recipe.id}/editar`} className="btn">
                <PencilIcon size={18} />
                Editar
              </Link>
              <DeleteRecipe id={recipe.id} title={recipe.title} />
            </div>
          )}
        </div>
      </header>

      <main id="contenido" className="recipe">
        <RecipeImage image={recipe.image} title={recipe.title} className="recipe-photo" />

        <div className="recipe-body">
          <div className="recipe-columns">
            <section className="ingredients-col" aria-labelledby="ingredientes">
              <div className="section-head">
                <h2 id="ingredientes">Ingredientes</h2>
                <span className="count">{recipe.ingredients.length}</span>
              </div>
              {recipe.ingredients.length ? (
                <ul className="ingredients">
                  {recipe.ingredients.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="muted-note">Esta receta no tiene ingredientes apuntados.</p>
              )}
            </section>

            <section aria-labelledby="pasos">
              <div className="section-head">
                <h2 id="pasos">Pasos</h2>
                <WakeLockSwitch />
              </div>
              {recipe.steps.length ? (
                <Steps recipeId={recipe.id} steps={recipe.steps} />
              ) : (
                <p className="muted-note">Esta receta no tiene pasos apuntados.</p>
              )}
            </section>
          </div>
        </div>
      </main>

      <SiteFoot signedIn={!!user} />
    </>
  );
}
