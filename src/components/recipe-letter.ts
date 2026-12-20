/** Letra del uñero a la que pertenece un título. */
export function indexLetter(title: string) {
  const first = title.normalize("NFD").replace(/\p{Diacritic}/gu, "").trim().charAt(0).toUpperCase();
  if (title.trim().toUpperCase().startsWith("Ñ")) return "Ñ";
  return /[A-Z]/.test(first) ? first : "#";
}

export const ALPHABET = [..."ABCDEFGHIJKLMNÑOPQRSTUVWXYZ", "#"];
