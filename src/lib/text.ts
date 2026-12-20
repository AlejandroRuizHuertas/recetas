/** Minúsculas y sin tildes: "Jamón" y "jamon" coinciden al buscar. */
export function normalizeForSearch(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}

/** Limpia una lista de líneas del formulario: recorta y quita vacías. */
export function cleanLines(values: FormDataEntryValue[]) {
  return values
    .map((v) => (typeof v === "string" ? v.trim() : ""))
    .filter((v) => v.length > 0);
}
