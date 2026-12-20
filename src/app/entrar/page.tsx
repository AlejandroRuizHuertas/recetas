import type { Metadata } from "next";
import { SimpleCover } from "@/components/simple-cover";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Entrar" };

export default function LoginPage() {
  return (
    <>
      <SimpleCover title="Entrar como admin" back={{ href: "/", label: "Índice" }} />
      <main id="contenido" className="form-page narrow">
        <p className="form-intro">Con la sesión iniciada puedes añadir, editar y eliminar recetas.</p>
        <LoginForm />
      </main>
    </>
  );
}
