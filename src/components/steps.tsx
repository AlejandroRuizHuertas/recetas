"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const storageKey = (id: number) => `recetario:paso:${id}`;

function readStored(id: number, count: number) {
  try {
    const raw = localStorage.getItem(storageKey(id));
    const n = raw === null ? null : Number(raw);
    return n !== null && Number.isInteger(n) && n >= 0 && n < count ? n : null;
  } catch {
    return null;
  }
}

function writeStored(id: number, value: number | null) {
  try {
    if (value === null) localStorage.removeItem(storageKey(id));
    else localStorage.setItem(storageKey(id), String(value));
  } catch {
    // Sin almacenamiento disponible: el paso solo se marca en esta visita.
  }
}

/** Pasos numerados. Tocar uno lo marca; se recuerda dónde te quedaste. */
export function Steps({ recipeId, steps }: { recipeId: number; steps: string[] }) {
  const [current, setCurrent] = useState<number | null>(null);
  const [resumeFrom, setResumeFrom] = useState<number | null>(null);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const stored = readStored(recipeId, steps.length);
    if (stored !== null) {
      setCurrent(stored);
      setResumeFrom(stored);
    }
  }, [recipeId, steps.length]);

  function select(index: number) {
    const next = current === index ? null : index;
    setCurrent(next);
    setResumeFrom(null);
    writeStored(recipeId, next);
  }

  function goTo(index: number) {
    setResumeFrom(null);
    refs.current[index]?.scrollIntoView({ block: "center" });
    refs.current[index]?.querySelector("button")?.focus({ preventScroll: true });
  }

  return (
    <>
      {resumeFrom !== null && (
        <p className="resume">
          Te quedaste en el paso {resumeFrom + 1}.
          <button type="button" onClick={() => goTo(resumeFrom)}>
            Ir al paso {resumeFrom + 1}
          </button>
          <button
            type="button"
            onClick={() => {
              setCurrent(null);
              setResumeFrom(null);
              writeStored(recipeId, null);
            }}
          >
            Empezar de nuevo
          </button>
        </p>
      )}
      <p className="step-hint">Toca un paso para marcar por dónde vas.</p>
      <ol className="steps">
        {steps.map((step, i) => (
          <li
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className="step"
            data-current={current === i}
          >
            <button type="button" aria-pressed={current === i} onClick={() => select(i)}>
              <span className="step-number" aria-hidden="true">
                {i + 1}
              </span>
              <span>
                <span className="sr-only">Paso {i + 1}: </span>
                {step}
              </span>
            </button>
          </li>
        ))}
      </ol>
    </>
  );
}

const subscribeNoop = () => () => {};

/** Mantiene la pantalla encendida mientras la receta está abierta. */
export function WakeLockSwitch() {
  const supported = useSyncExternalStore(
    subscribeNoop,
    () => "wakeLock" in navigator,
    () => false,
  );
  const [on, setOn] = useState(false);
  const lock = useRef<WakeLockSentinel | null>(null);

  useEffect(() => {
    if (!on) return;
    let cancelled = false;
    async function acquire() {
      try {
        const sentinel = await navigator.wakeLock.request("screen");
        if (cancelled) {
          sentinel.release();
          return;
        }
        lock.current = sentinel;
      } catch {
        setOn(false);
      }
    }
    function onVisible() {
      // El sistema suelta el bloqueo al cambiar de app; se recupera al volver.
      if (document.visibilityState === "visible" && (!lock.current || lock.current.released)) acquire();
    }
    acquire();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", onVisible);
      lock.current?.release().catch(() => {});
      lock.current = null;
    };
  }, [on]);

  if (!supported) return null;
  return (
    <button type="button" role="switch" aria-checked={on} className="switch" onClick={() => setOn((v) => !v)}>
      <span className="switch-track" aria-hidden="true" />
      Pantalla siempre encendida
    </button>
  );
}
