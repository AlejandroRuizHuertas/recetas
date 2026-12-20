"use client";

import { useEffect, useState } from "react";
import { ALPHABET } from "./recipe-letter";

/** Uñero A–Z: salta a la letra y marca la que estás leyendo. */
export function ThumbIndex({ present }: { present: string[] }) {
  const [current, setCurrent] = useState(present[0]);

  useEffect(() => {
    const groups = present
      .map((l) => document.getElementById(`letra-${l}`))
      .filter((el): el is HTMLElement => el !== null);
    if (!groups.length) return;
    const visible = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) visible.set(entry.target.id, entry.isIntersecting);
        const first = groups.find((g) => visible.get(g.id));
        if (first) setCurrent(first.id.replace("letra-", ""));
      },
      { rootMargin: "0px 0px -60% 0px" },
    );
    groups.forEach((g) => observer.observe(g));
    return () => observer.disconnect();
  }, [present]);

  return (
    <nav className="thumb-index" aria-label="Índice alfabético">
      {ALPHABET.map((letter) =>
        present.includes(letter) ? (
          <a
            key={letter}
            href={`#letra-${letter}`}
            aria-current={letter === current ? "true" : undefined}
            aria-label={letter === "#" ? "Otros" : `Letra ${letter}`}
            onClick={() => setCurrent(letter)}
          >
            {letter}
          </a>
        ) : (
          <span key={letter} aria-hidden="true">
            {letter}
          </span>
        ),
      )}
    </nav>
  );
}
