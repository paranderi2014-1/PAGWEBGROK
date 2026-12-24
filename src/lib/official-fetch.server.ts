import { classifyOfficialSource, resolveOfficialRedirect } from "./legal-sources.ts";

const REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308]);

export async function fetchOfficialResponse(
  initialUrl: string,
  init: RequestInit,
  fetcher: typeof fetch = fetch,
  maxRedirects = 4,
): Promise<Response> {
  let currentUrl = initialUrl;

  for (let redirectCount = 0; redirectCount <= maxRedirects; redirectCount += 1) {
    const currentCheck = classifyOfficialSource(currentUrl);
    if (!currentCheck.valid) {
      throw new Error("Se bloqueó una URL que no pertenece a una fuente oficial HTTPS autorizada.");
    }

    const response = await fetcher(currentUrl, { ...init, redirect: "manual" });
    if (!REDIRECT_STATUSES.has(response.status)) return response;

    const location = response.headers.get("location");
    await response.body?.cancel().catch(() => undefined);
    if (!location) throw new Error("La fuente oficial devolvió una redirección sin destino.");

    const nextUrl = resolveOfficialRedirect(currentUrl, location);
    if (!nextUrl) {
      throw new Error("La fuente oficial intentó una redirección a un dominio o protocolo no oficial.");
    }
    if (redirectCount === maxRedirects) {
      throw new Error("La fuente oficial excedió el máximo de redirecciones permitidas.");
    }
    currentUrl = nextUrl;
  }

  throw new Error("No se pudo completar la recuperación de la fuente oficial.");
}

export async function readLimitedResponseText(
  response: Response,
  maxBytes: number,
): Promise<string> {
  const declaredLength = Number(response.headers.get("content-length"));
  if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
    await response.body?.cancel().catch(() => undefined);
    throw new Error("El documento oficial supera el tamaño máximo de descarga permitido.");
  }
  if (!response.body) return "";

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let totalBytes = 0;
  let text = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > maxBytes) {
        await reader.cancel();
        throw new Error("El documento oficial supera el tamaño máximo de descarga permitido.");
      }
      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
    return text;
  } finally {
    reader.releaseLock();
  }
}
