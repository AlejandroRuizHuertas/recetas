"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { deleteRecipe } from "@/app/actions";
import { TrashIcon } from "./icons";

function ConfirmButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn btn-danger" disabled={pending}>
      {pending ? "Eliminando…" : "Sí, eliminar"}
    </button>
  );
}

/** Eliminar pide confirmación en línea, sin ventana modal. */
export function DeleteRecipe({ id, title }: { id: number; title: string }) {
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return (
      <button type="button" className="btn btn-ghost" onClick={() => setAsking(true)}>
        <TrashIcon size={18} />
        Eliminar
      </button>
    );
  }
  return (
    <form action={deleteRecipe} className="confirm" role="group" aria-label="Confirmar eliminación">
      <input type="hidden" name="id" value={id} />
      <p>¿Eliminar «{title}»? No se puede deshacer.</p>
      <ConfirmButton />
      <button type="button" className="btn btn-ghost" onClick={() => setAsking(false)} autoFocus>
        Cancelar
      </button>
    </form>
  );
}
