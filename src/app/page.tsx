import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { countRecipes, listRecipes } from "@/lib/recipes";
import { PlusIcon } from "@/components/icons";
import { RecipeImage } from "@/components/recipe-image";
import { indexLetter } from "@/components/recipe-letter";
import { SearchField } from "@/components/search-field";
import { SessionLink } from "@/components/session-link";
import { SiteFoot } from "@/components/site-foot";
import { ThumbIndex } from "@/components/thumb-index";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ q?: string }> };

export default async function Home({ searchParams }: Props) {
  const { q = "" } = await searchParams;
  const query = q.slice(0, 100);
  const [user, items, total] = await Promise.all([getCurrentUser(), listRecipes(query), countRecipes()]);
  const isAdmin = !!user && !user.mustChangePassword;

  const groups = new Map<string, typeof items>();
  for (const item of items) {
    const letter = indexLetter(item.title);
    groups.set(letter, [...(groups.get(letter) ?? []), item]);
  }
  const letters = [...groups.keys()];

  return (
    <>
      <header className="cover on-red">
        <div className="cover-inner">
          <div className="cover-top">
            <div>
              <h1 className="brand-heading">
                <Link href="/" className="brand">
                  Recetario
                </Link>
              </h1>
              <div>
                <span className="tag">{total === 1 ? "1 receta" : `${total} recetas`}</span>
              </div>
            </div>
            <div className="cover-actions">
              {isAdmin && (
                <Link href="/recetas/nueva" className="btn">
                  <PlusIcon size={18} />
                  <span>
                    Nueva<span className="hide-narrow">&nbsp;receta</span>
                  </span>
                </Link>
              )}
              <SessionLink signedIn={!!user} />
            </div>
          </div>
          <SearchField initial={query} />
        </div>
      </header>

      <div className="index-wrap">
        <main id="contenido" className="index">
          {query && items.length > 0 && (
            <p className="index-status" role="status">
              <strong>{items.length}</strong> {items.length === 1 ? "receta" : "recetas"} con «{query}» en el título
            </p>
          )}

          {total === 0 ? (
            <section className="empty">
              <h2>El recetario está vacío</h2>
              {isAdmin ? (
                <>
                  <p>Añade la primera receta con su foto, ingredientes y pasos. Aparecerá aquí, ordenada por título.</p>
                  <Link href="/recetas/nueva" className="btn">
                    <PlusIcon size={18} />
                    Añadir la primera receta
                  </Link>
                </>
              ) : (
                <p>Cuando se añadan recetas aparecerán aquí, ordenadas por título.</p>
              )}
            </section>
          ) : items.length === 0 ? (
            <section className="empty" role="status">
              <h2>Ninguna receta tiene «{query}» en el título</h2>
              <p>Prueba con otra palabra o con parte del nombre.</p>
              <Link href="/" className="btn btn-ghost">
                Ver todas las recetas
              </Link>
            </section>
          ) : (
            <div className="index-groups">
            {[...groups.entries()].map(([letter, entries]) => (
              <section key={letter} id={`letra-${letter}`} className="letter-group" aria-labelledby={`h-${letter}`}>
                <h2 id={`h-${letter}`} className="letter-heading">
                  {letter === "#" ? "Otros" : letter}
                </h2>
                <ol className="entries">
                  {entries.map((r) => (
                    <li key={r.id} className="entry">
                      <Link href={`/recetas/${r.id}`}>
                        <RecipeImage image={r.image} title={r.title} className="entry-thumb" />
                        <span className="entry-title">{r.title}</span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
            </div>
          )}
        </main>
        {letters.length > 0 && <ThumbIndex present={letters} />}
      </div>

      <SiteFoot />
    </>
  );
}
