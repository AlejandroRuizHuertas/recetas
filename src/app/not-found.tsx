import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <header className="cover on-red">
        <div className="cover-inner">
          <Link href="/" className="brand">
            Recetario
          </Link>
        </div>
      </header>
      <main id="contenido" className="form-page">
        <section className="empty">
          <h2>Esta receta no está en el recetario</h2>
          <p>Puede que se haya eliminado o que el enlace esté mal.</p>
          <Link href="/" className="btn">
            Volver al índice
          </Link>
        </section>
      </main>
    </>
  );
}
