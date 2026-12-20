import Link from "next/link";
import { logout } from "@/app/actions";

export function SiteFoot({ signedIn }: { signedIn: boolean }) {
  return (
    <footer className="site-foot">
      <div className="site-foot-inner">
        <span>Recetario de casa</span>
        {signedIn ? (
          <form action={logout}>
            <button type="submit" className="link-button">
              Cerrar sesión
            </button>
          </form>
        ) : (
          <Link href="/entrar">Entrar como admin</Link>
        )}
      </div>
    </footer>
  );
}
