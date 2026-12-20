import Link from "next/link";
import { logout } from "@/app/actions";
import { LogOutIcon, UserIcon } from "./icons";

/** Entrar o salir, siempre arriba a la derecha de la cubierta. */
export function SessionLink({ signedIn }: { signedIn: boolean }) {
  if (signedIn) {
    return (
      <form action={logout}>
        <button type="submit" className="btn btn-ghost">
          <LogOutIcon size={18} />
          Salir
        </button>
      </form>
    );
  }
  return (
    <Link href="/entrar" className="btn btn-ghost">
      <UserIcon size={18} />
      Entrar
    </Link>
  );
}
