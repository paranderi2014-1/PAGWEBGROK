export type RateLimitDecision = {
  allowed: boolean;
  retryAfterSeconds: number;
};

type RateLimitEntry = { count: number; resetAt: number };

type RateLimitGlobal = typeof globalThis & {
  __lexiaRequestLimits?: Map<string, RateLimitEntry>;
};

function buckets(): Map<string, RateLimitEntry> {
  const root = globalThis as RateLimitGlobal;
  root.__lexiaRequestLimits ??= new Map<string, RateLimitEntry>();
  return root.__lexiaRequestLimits;
}

export function resetRateLimitsForTests(): void {
  buckets().clear();
}

export function consumeRateLimit(
  key: string,
  limit: number,
  windowMs: number,
  now = Date.now(),
): RateLimitDecision {
  const store = buckets();
  const current = store.get(key);
  if (!current || current.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (current.count >= limit) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }

  current.count += 1;
  if (store.size > 5_000) {
    for (const [candidate, value] of store) {
      if (value.resetAt <= now) store.delete(candidate);
    }
  }
  return { allowed: true, retryAfterSeconds: 0 };
}

export function getClientAddress(request: Request): string {
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp && !realIp.includes(",")) return realIp.slice(0, 80);

  const vercelIp = request.headers.get("x-vercel-forwarded-for")?.trim();
  if (vercelIp) return vercelIp.split(",").at(-1)?.trim().slice(0, 80) || "unknown";

  const forwarded = request.headers.get("x-forwarded-for") ?? "";
  return forwarded.split(",").at(-1)?.trim().slice(0, 80) || "unknown";
}

export type BoundedJsonResult<T> =
  | { ok: true; value: T }
  | { ok: false; status: 400 | 413; message: string };

export async function readBoundedJson<T>(
  request: Request,
  maxBytes: number,
): Promise<BoundedJsonResult<T>> {
  const declaredLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
    return { ok: false, status: 413, message: "El cuerpo de la solicitud supera el tamaño permitido." };
  }

  if (!request.body) {
    return { ok: false, status: 400, message: "La solicitud no contiene un cuerpo JSON." };
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > maxBytes) {
        await reader.cancel();
        return { ok: false, status: 413, message: "El cuerpo de la solicitud supera el tamaño permitido." };
      }
      chunks.push(value);
    }
  } catch {
    return { ok: false, status: 400, message: "No se pudo leer el cuerpo de la solicitud." };
  } finally {
    reader.releaseLock();
  }

  const body = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    return { ok: true, value: JSON.parse(new TextDecoder().decode(body)) as T };
  } catch {
    return { ok: false, status: 400, message: "El cuerpo de la solicitud no contiene JSON válido." };
  }
}

export function rateLimitResponse(retryAfterSeconds: number, message: string): Response {
  return Response.json(
    { error: message },
    {
      status: 429,
      headers: {
        "Retry-After": String(retryAfterSeconds),
        "Cache-Control": "no-store",
      },
    },
  );
}
