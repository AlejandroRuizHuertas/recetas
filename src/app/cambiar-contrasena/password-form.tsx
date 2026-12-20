"use client";

import { useActionState } from "react";
import { changePassword } from "@/app/actions";
import { SubmitButton } from "@/components/submit-button";

const fields = [
  { name: "current", label: "Contraseña actual", autoComplete: "current-password" },
  { name: "next", label: "Nueva contraseña", autoComplete: "new-password", help: "Al menos 10 caracteres." },
  { name: "confirm", label: "Repite la nueva contraseña", autoComplete: "new-password" },
] as const;

export function PasswordForm() {
  const [state, action] = useActionState(changePassword, undefined);
  return (
    <form action={action} noValidate>
      {fields.map((f) => {
        const error = state?.fieldErrors?.[f.name];
        return (
          <div className="field" key={f.name}>
            <label htmlFor={f.name}>{f.label}</label>
            <input
              id={f.name}
              name={f.name}
              type="password"
              className="input"
              autoComplete={f.autoComplete}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? `${f.name}-error` : "help" in f ? `${f.name}-help` : undefined}
              required
            />
            {"help" in f && !error && (
              <span id={`${f.name}-help`} className="help">
                {f.help}
              </span>
            )}
            {error && (
              <span id={`${f.name}-error`} className="field-error">
                {error}
              </span>
            )}
          </div>
        );
      })}
      {state?.error && (
        <p className="form-error" role="alert">
          {state.error}
        </p>
      )}
      <div className="form-actions">
        <SubmitButton pendingLabel="Guardando…">Guardar contraseña</SubmitButton>
      </div>
    </form>
  );
}
