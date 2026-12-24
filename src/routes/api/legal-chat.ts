import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { runHybridLegalAgent, type SdkMode } from "@/lib/legal-agent.server";
import type { Caso } from "@/lib/lexia-data";
import {
  consumeRateLimit,
  getClientAddress,
  rateLimitResponse,
  readBoundedJson,
} from "@/lib/security/request-guard";

const MAX_BODY_BYTES = 64 * 1024;
const MAX_PROMPT_CHARS = 4_000;
const MAX_URLS = 20;
const RATE_LIMIT = 12;
const RATE_WINDOW_MS = 10 * 60 * 1000;

const activeCaseSchema = z.object({
  id: z.string().min(1).max(80),
  materia: z.string().min(1).max(80),
  titulo: z.string().min(1).max(300),
  sede: z.string().min(1).max(200),
  estado: z.string().min(1).max(100),
  plazo: z.string().min(1).max(100),
  vence: z.string().min(1).max(80),
  riesgo: z.enum(["Alto", "Medio", "Bajo"]),
  avance: z.number().int().min(0).max(100),
  ia: z.string().max(2_000),
  hitos: z.array(z.object({ t: z.string().min(1).max(80), d: z.string().min(1).max(300) })).max(10),
});

export const Route = createFileRoute("/api/legal-chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const rate = consumeRateLimit(
          `legal-chat:${getClientAddress(request)}`,
          RATE_LIMIT,
          RATE_WINDOW_MS,
        );
        if (!rate.allowed) {
          return rateLimitResponse(
            rate.retryAfterSeconds,
            "Alcanzaste el límite temporal de consultas. Esperá antes de volver a intentar.",
          );
        }

        const parsedBody = await readBoundedJson<unknown>(request, MAX_BODY_BYTES);
        if (!parsedBody.ok) {
          return Response.json({ error: parsedBody.message }, { status: parsedBody.status });
        }
        if (
          typeof parsedBody.value !== "object" ||
          parsedBody.value === null ||
          Array.isArray(parsedBody.value)
        ) {
          return Response.json({ error: "La solicitud debe ser un objeto JSON." }, { status: 400 });
        }

        const body = parsedBody.value as Record<string, unknown>;
        const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
        if (!prompt) {
          return Response.json(
            { error: "Debe ingresar una consulta jurídica o URL oficial." },
            { status: 400 },
          );
        }
        if (prompt.length > MAX_PROMPT_CHARS) {
          return Response.json(
            { error: `La consulta no puede superar ${MAX_PROMPT_CHARS} caracteres.` },
            { status: 400 },
          );
        }

        let urls: string[] = [];
        if (body.urls !== undefined) {
          if (
            !Array.isArray(body.urls) ||
            body.urls.length > MAX_URLS ||
            body.urls.some((url) => typeof url !== "string" || url.trim().length === 0 || url.length > 2_048)
          ) {
            return Response.json(
              { error: `Se admiten hasta ${MAX_URLS} URLs válidas, de máximo 2.048 caracteres cada una.` },
              { status: 400 },
            );
          }
          urls = body.urls.map((url) => (url as string).trim());
        }

        if (body.enableSearch !== undefined && typeof body.enableSearch !== "boolean") {
          return Response.json({ error: "El parámetro enableSearch debe ser booleano." }, { status: 400 });
        }
        const enableSearch = typeof body.enableSearch === "boolean" ? body.enableSearch : true;

        const sdkMode: SdkMode =
          body.sdkMode === "firebase-ai-logic" || body.sdkMode === "google-genai"
            ? body.sdkMode
            : "auto";
        if (
          body.sdkMode !== undefined &&
          body.sdkMode !== "auto" &&
          body.sdkMode !== "firebase-ai-logic" &&
          body.sdkMode !== "google-genai"
        ) {
          return Response.json({ error: "El modo de IA solicitado no es válido." }, { status: 400 });
        }

        let activeCase: Caso | null = null;
        if (body.activeCase !== undefined && body.activeCase !== null) {
          const parsedCase = activeCaseSchema.safeParse(body.activeCase);
          if (!parsedCase.success) {
            return Response.json({ error: "Los datos del expediente activo no tienen un formato válido." }, { status: 400 });
          }
          activeCase = parsedCase.data;
        }

        try {
          const result = await runHybridLegalAgent({
            prompt,
            urls,
            enableSearch,
            sdkMode,
            activeCase,
          });
          return Response.json(result, { headers: { "Cache-Control": "no-store" } });
        } catch (error) {
          console.error("[legal-chat] request failed", error);
          return Response.json(
            { error: "No se pudo completar la consulta jurídica. Intentá nuevamente en unos minutos." },
            { status: 500, headers: { "Cache-Control": "no-store" } },
          );
        }
      },
    },
  },
});
