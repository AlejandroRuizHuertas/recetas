import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { SimpleCover } from "@/components/simple-cover";
import { SessionLink } from "@/components/session-link";
import { SiteFoot } from "@/components/site-foot";
import { PasswordForm } from "./password-form";

export const metadata: Metadata = { title: "Cambiar contraseña" };
export const dynamic = "force-dynamic";

export default async function ChangePasswordPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/entrar");
  const firstTime = user.mustChangePassword;

  return (
    <>
      <SimpleCover
        title={firstTime ? "Elige tu contraseña" : "Cambiar contraseña"}
        back={firstTime ? undefined : { href: "/", label: "Índice" }}
        actions={<SessionLink signedIn />}
      />
      <main id="contenido" className="form-page narrow">
        <p className="form-intro">
          {firstTime
            ? "Antes de seguir, cambia la contraseña inicial por una tuya. La inicial dejará de funcionar."
            : "Al cambiarla se cerrará la sesión en los demás dispositivos."}
        </p>
        <PasswordForm />
      </main>
      <SiteFoot />
    </>
  );
}
