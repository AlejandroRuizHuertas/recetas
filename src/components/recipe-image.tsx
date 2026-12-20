type Props = { image: string | null; title: string; className: string };

/** Foto de la receta, o un cuenco dibujado si todavía no tiene foto. */
export function RecipeImage({ image, className }: Props) {
  if (image) {
    return <img src={`/imagenes/${image}`} alt="" className={className} loading="lazy" decoding="async" />;
  }
  return (
    <span className={`${className} placeholder`} aria-hidden="true">
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 14c-2 3 2 5 0 8M32 11c-2 3 2 5 0 8M40 14c-2 3 2 5 0 8" />
        <path d="M8 30h48c0 13-10 22-24 22S8 43 8 30z" />
        <path d="M22 52h20" />
      </svg>
    </span>
  );
}
