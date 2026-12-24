import { createFileRoute } from "@tanstack/react-router";
import { GoogleGenAI } from "@google/genai";
import {
  consumeRateLimit,
  getClientAddress,
  rateLimitResponse,
  readBoundedJson,
} from "@/lib/security/request-guard";

const MAX_AUDIO_BASE64_BYTES = 10 * 1024 * 1024;
const MAX_REQUEST_BYTES = MAX_AUDIO_BASE64_BYTES + 16 * 1024;
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const ALLOWED_AUDIO_TYPES = new Set([
  "audio/webm",
  "audio/mp4",
  "audio/mpeg",
  "audio/wav",
  "audio/ogg",
  "audio/aac",
  "audio/flac",
]);

export const Route = createFileRoute("/api/transcribe")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const rate = consumeRateLimit(
          `transcribe:${getClientAddress(request)}`,
          RATE_LIMIT,
          RATE_WINDOW_MS,
        );
        if (!rate.allowed) {
          return rateLimitResponse(
            rate.retryAfterSeconds,
            "Alcanzaste el límite temporal de transcripciones. Esperá antes de volver a intentar.",
          );
        }

        const parsedBody = await readBoundedJson<unknown>(request, MAX_REQUEST_BYTES);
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
        const audioBase64 = typeof body.audioBase64 === "string" ? body.audioBase64.trim() : "";
        const mimeType =
          typeof body.mimeType === "string" ? body.mimeType.split(";")[0]?.trim().toLowerCase() : "";

        if (
          !audioBase64 ||
          audioBase64.length > MAX_AUDIO_BASE64_BYTES ||
          audioBase64.length % 4 !== 0 ||
          !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(audioBase64)
        ) {
          return Response.json({ error: "Audio vacío, inválido o superior al tamaño permitido." }, { status: 400 });
        }
        if (!mimeType || !ALLOWED_AUDIO_TYPES.has(mimeType)) {
          return Response.json({ error: "El formato de audio no está admitido." }, { status: 400 });
        }

        const apiKey = process.env.GEMINI_API_KEY?.trim();
        if (!apiKey) {
          return Response.json(
            { error: "La transcripción del lado del servidor no está configurada." },
            { status: 503 },
          );
        }

        try {
          const ai = new GoogleGenAI({
            apiKey,
            httpOptions: { headers: { "User-Agent": "LexIA-Paraguay/1.0" } },
          });
          const response = await ai.models.generateContent({
            model: "gemini-3.5-transcribe",
            contents: {
              parts: [
                { inlineData: { mimeType, data: audioBase64 } },
                {
                  text: "Transcribí exactamente en español jurídico paraguayo este dictado de voz para búsqueda legislativa (ej. artículos de códigos, leyes, acordadas, plazos procesales). Devolvé únicamente el texto transcripto sin comentarios adicionales.",
                },
              ],
            },
          });
          const transcript = (response.text ?? "").trim();
          return Response.json({ transcript }, { headers: { "Cache-Control": "no-store" } });
        } catch (error) {
          console.error("[transcribe] provider request failed", error);
          return Response.json(
            { error: "No se pudo transcribir el audio. Intentá nuevamente en unos minutos." },
            { status: 502, headers: { "Cache-Control": "no-store" } },
          );
        }
      },
    },
  },
});
