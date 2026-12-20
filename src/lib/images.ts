import "server-only";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

export const UPLOAD_DIR = path.resolve(/*turbopackIgnore: true*/ process.env.UPLOAD_DIR ?? "./uploads");
export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
const NAME_PATTERN = /^[a-f0-9-]{36}\.webp$/;

/** Guarda la foto subida redimensionada a WebP y devuelve su nombre de archivo. */
export async function saveImage(file: File) {
  if (file.size > MAX_UPLOAD_BYTES) throw new ImageError("La foto pesa más de 10 MB.");
  const input = Buffer.from(await file.arrayBuffer());
  let output: Buffer;
  try {
    output = await sharp(input)
      .rotate()
      .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 80 })
      .toBuffer();
  } catch {
    throw new ImageError("No se ha podido leer la foto. Prueba con un JPG, PNG o WebP.");
  }
  await mkdir(/*turbopackIgnore: true*/ UPLOAD_DIR, { recursive: true });
  const name = `${randomUUID()}.webp`;
  await writeFile(/*turbopackIgnore: true*/ path.join(UPLOAD_DIR, name), output);
  return name;
}

export async function readImage(name: string) {
  if (!NAME_PATTERN.test(name)) return null;
  try {
    return await readFile(/*turbopackIgnore: true*/ path.join(UPLOAD_DIR, name));
  } catch {
    return null;
  }
}

export async function deleteImage(name: string | null | undefined) {
  if (!name || !NAME_PATTERN.test(name)) return;
  await unlink(/*turbopackIgnore: true*/ path.join(UPLOAD_DIR, name)).catch(() => {});
}

export class ImageError extends Error {}
