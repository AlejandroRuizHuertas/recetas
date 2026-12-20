import { readImage } from "@/lib/images";

export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const data = await readImage(name);
  if (!data) return new Response("No encontrada", { status: 404 });
  return new Response(new Uint8Array(data), {
    headers: {
      "Content-Type": "image/webp",
      // El nombre es único por foto, así que puede cachearse para siempre.
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
