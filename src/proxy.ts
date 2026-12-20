import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/lib/session-token";

const CHANGE_PASSWORD = "/cambiar-contrasena";
const LOGIN = "/entrar";

function needsAdmin(pathname: string) {
  return (
    pathname === "/recetas/nueva" ||
    /^\/recetas\/\d+\/editar$/.test(pathname) ||
    pathname === CHANGE_PASSWORD
  );
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const session = await verifySession(request.cookies.get(SESSION_COOKIE)?.value);

  // Nada más entrar, el admin debe cambiar la contraseña inicial.
  if (session?.mustChangePassword && pathname !== CHANGE_PASSWORD) {
    return NextResponse.redirect(new URL(CHANGE_PASSWORD, request.url));
  }
  if (!session && needsAdmin(pathname)) {
    return NextResponse.redirect(new URL(LOGIN, request.url));
  }
  if (session && !session.mustChangePassword && pathname === LOGIN) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|imagenes/|favicon.ico|icon.svg).*)"],
};
