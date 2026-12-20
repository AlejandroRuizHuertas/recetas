import Link from "next/link";
import { ArrowLeftIcon } from "./icons";

/** Cubierta corta para las pantallas de formulario. */
export function SimpleCover({
  title,
  back,
  actions,
}: {
  title: string;
  back?: { href: string; label: string };
  actions?: React.ReactNode;
}) {
  return (
    <header className="cover on-red">
      <div className="cover-inner">
        <div className="running-head">
          {back ? (
            <Link href={back.href} className="back-link">
              <ArrowLeftIcon size={18} />
              {back.label}
            </Link>
          ) : (
            <Link href="/" className="brand brand-small">
              Recetario
            </Link>
          )}
          {actions}
        </div>
        <h1 className="recipe-title">{title}</h1>
      </div>
    </header>
  );
}
