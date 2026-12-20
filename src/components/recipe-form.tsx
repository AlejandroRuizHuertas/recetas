"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import { saveRecipe } from "@/app/actions";
import { ArrowDownIcon, ArrowUpIcon, ImageIcon, PlusIcon, TrashIcon } from "./icons";
import { RecipeImage } from "./recipe-image";
import { SubmitButton } from "./submit-button";

type Line = { key: number; value: string };
type Initial = { id?: number; title: string; image: string | null; ingredients: string[]; steps: string[] };

let nextKey = 1;
const toLines = (values: string[]) => (values.length ? values : [""]).map((value) => ({ key: nextKey++, value }));

function LineList({
  name,
  legend,
  help,
  addLabel,
  itemLabel,
  multiline,
  initial,
}: {
  name: string;
  legend: string;
  help: string;
  addLabel: string;
  itemLabel: string;
  multiline?: boolean;
  initial: string[];
}) {
  const [lines, setLines] = useState<Line[]>(() => toLines(initial));
  const focusKey = useRef<number | null>(null);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (focusKey.current === null) return;
    list.current?.querySelector<HTMLElement>(`[data-key="${focusKey.current}"]`)?.focus();
    focusKey.current = null;
  });

  function update(key: number, value: string) {
    setLines((ls) => ls.map((l) => (l.key === key ? { ...l, value } : l)));
  }

  function addAfter(index: number) {
    const line = { key: nextKey++, value: "" };
    focusKey.current = line.key;
    setLines((ls) => [...ls.slice(0, index + 1), line, ...ls.slice(index + 1)]);
  }

  function remove(index: number) {
    setLines((ls) => {
      if (ls.length === 1) {
        focusKey.current = ls[0].key;
        return [{ ...ls[0], value: "" }];
      }
      const next = ls.filter((_, i) => i !== index);
      focusKey.current = next[Math.max(0, index - 1)].key;
      return next;
    });
  }

  function move(index: number, delta: number) {
    setLines((ls) => {
      const target = index + delta;
      if (target < 0 || target >= ls.length) return ls;
      const next = [...ls];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  return (
    <fieldset className="field">
      <legend>{legend}</legend>
      <span className="help">{help}</span>
      <ol className="line-list" ref={list}>
        {lines.map((line, i) => {
          const label = `${itemLabel} ${i + 1}`;
          const common = {
            name,
            "data-key": line.key,
            "aria-label": label,
            value: line.value,
          };
          return (
            <li key={line.key} className="line">
              <span className="line-number" aria-hidden="true">
                {i + 1}
              </span>
              {multiline ? (
                <textarea
                  {...common}
                  className="textarea"
                  rows={2}
                  onChange={(e) => update(line.key, e.target.value)}
                />
              ) : (
                <input
                  {...common}
                  className="input"
                  autoComplete="off"
                  enterKeyHint="next"
                  onChange={(e) => update(line.key, e.target.value)}
                  onKeyDown={(e) => {
                    // Intro añade la siguiente línea, como en una lista de papel.
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addAfter(i);
                    }
                  }}
                />
              )}
              <span className="line-tools">
                <button type="button" className="icon-btn" aria-label={`Subir ${label}`} disabled={i === 0} onClick={() => move(i, -1)}>
                  <ArrowUpIcon size={18} />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={`Bajar ${label}`}
                  disabled={i === lines.length - 1}
                  onClick={() => move(i, 1)}
                >
                  <ArrowDownIcon size={18} />
                </button>
                <button type="button" className="icon-btn remove" aria-label={`Quitar ${label}`} onClick={() => remove(i)}>
                  <TrashIcon size={18} />
                </button>
              </span>
            </li>
          );
        })}
      </ol>
      <div>
        <button type="button" className="btn btn-ghost add-line" onClick={() => addAfter(lines.length - 1)}>
          <PlusIcon size={18} />
          {addLabel}
        </button>
      </div>
    </fieldset>
  );
}

export function RecipeForm({ initial }: { initial: Initial }) {
  const [state, action] = useActionState(saveRecipe, undefined);
  const [title, setTitle] = useState(initial.title);
  const [preview, setPreview] = useState<string | null>(initial.image ? `/imagenes/${initial.image}` : null);
  const [removeImage, setRemoveImage] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const errors = state?.fieldErrors ?? {};

  useEffect(() => {
    return () => {
      if (preview?.startsWith("blob:")) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const cancelHref = initial.id ? `/recetas/${initial.id}` : "/";

  return (
    <form action={action} noValidate encType="multipart/form-data">
      {initial.id && <input type="hidden" name="id" value={initial.id} />}
      <input type="hidden" name="removeImage" value={removeImage ? "1" : "0"} />

      <div className="field">
        <label htmlFor="title">Título</label>
        <input
          id="title"
          name="title"
          className="input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={160}
          required
          aria-invalid={errors.title ? true : undefined}
          aria-describedby={errors.title ? "title-error" : undefined}
        />
        {errors.title && (
          <span id="title-error" className="field-error">
            {errors.title}
          </span>
        )}
      </div>

      <div className="field">
        <span className="label" id="image-label">
          Foto
        </span>
        <div className="image-field">
          {preview && !removeImage ? (
            <img src={preview} alt="Vista previa de la foto" className="image-preview" />
          ) : (
            <RecipeImage image={null} title={title} className="image-preview" />
          )}
          <div className="image-controls">
            <input
              ref={fileInput}
              id="image"
              name="image"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="file-input"
              aria-labelledby="image-label"
              aria-describedby="image-help"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setPreview(URL.createObjectURL(file));
                  setRemoveImage(false);
                }
              }}
            />
            <button type="button" className="btn btn-ghost" onClick={() => fileInput.current?.click()}>
              <ImageIcon size={18} />
              {preview && !removeImage ? "Cambiar foto" : "Elegir foto"}
            </button>
            {preview && !removeImage && (
              <button
                type="button"
                className="link-button"
                onClick={() => {
                  setRemoveImage(true);
                  if (fileInput.current) fileInput.current.value = "";
                }}
              >
                Quitar foto
              </button>
            )}
            <span id="image-help" className="help">
              JPG, PNG o WebP de hasta 10 MB. Sin foto se muestra un dibujo de un cuenco.
            </span>
            {errors.image && <span className="field-error">{errors.image}</span>}
          </div>
        </div>
      </div>

      <LineList
        name="ingredient"
        legend="Ingredientes"
        help="Uno por línea, con su cantidad: «200 g de harina». Intro añade otra línea."
        addLabel="Añadir ingrediente"
        itemLabel="Ingrediente"
        initial={initial.ingredients}
      />

      <LineList
        name="step"
        legend="Pasos"
        help="Un paso por casilla, en el orden en que se hacen."
        addLabel="Añadir paso"
        itemLabel="Paso"
        multiline
        initial={initial.steps}
      />

      {state?.error && (
        <p className="form-error" role="alert">
          {state.error}
        </p>
      )}
      {Object.keys(errors).length > 0 && (
        <p className="form-error" role="alert">
          Revisa los campos marcados.
        </p>
      )}

      <div className="form-actions">
        <SubmitButton pendingLabel="Guardando…">{initial.id ? "Guardar cambios" : "Guardar receta"}</SubmitButton>
        <Link href={cancelHref} className="btn btn-ghost">
          Cancelar
        </Link>
      </div>
    </form>
  );
}
