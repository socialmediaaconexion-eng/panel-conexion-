import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Recurso } from "@/lib/video";

// Videos y descargas de los cursos de LLAMAH: viven en el bucket privado `llamah` de Supabase Storage.
// En la base se guardan como «privado:carpeta/archivo.mp4». Quien llama ya comprobó el acceso (RLS de `lecciones`);
// aquí solo se cambia por un enlace firmado que vence en 4 horas.
const PREFIJO = "privado:";
const HORAS = 4;

export const esPrivado = (url?: string | null) => Boolean(url?.startsWith(PREFIJO));

export async function firmar(url: string | null, descargar?: string): Promise<string | null> {
  if (!url || !esPrivado(url)) return url;
  const { data } = await createAdminClient().storage.from("llamah")
    .createSignedUrl(url.slice(PREFIJO.length), HORAS * 3600, descargar ? { download: descargar } : undefined);
  return data?.signedUrl ?? null;
}

export async function firmarRecursos(lista: Recurso[]): Promise<Recurso[]> {
  const r = await Promise.all(lista.map(async (x) => ({ ...x, url: (await firmar(x.url, x.url.split("/").pop())) ?? "" })));
  return r.filter((x) => x.url);
}
