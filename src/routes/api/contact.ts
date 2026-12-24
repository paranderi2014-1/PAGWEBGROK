import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { dbSource, getSql } from "@/lib/db";
import { canPersistContactInEnvironment } from "@/lib/security/persistence-guard";
import { consumeRateLimit, getClientAddress, readBoundedJson } from "@/lib/security/request-guard";

/**
 * Registro de solicitudes de contacto y demostración.
 *
 * - Validación de servidor con zod (no se confía en el cliente).
 * - Trampa antispam: si el campo oculto viene completo, se responde 200 sin
 *   registrar nada (no se le enseña al bot qué falló).
 * - Límite simple por IP para evitar abuso del formulario.
 * - No hay destino de correo configurado todavía: la solicitud se guarda y se
 *   devuelve una referencia de seguimiento.
 */

const schema = z.object({
  nombre: z.string().trim().min(2, "Indicá tu nombre.").max(120),
  email: z
    .string()
    .trim()
    .max(160)
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, "Indicá un correo electrónico válido."),
  organizacion: z.string().trim().max(160).optional().default(""),
  interes: z.string().trim().max(60).optional().default("general"),
  mensaje: z.string().trim().min(10, "Contanos brevemente qué necesitás.").max(4000),
  consentimiento: z.boolean(),
  origen: z.enum(["contacto", "demo"]).optional().default("contacto"),
  website: z.string().max(200).optional().default(""),
});

/**
 * Tabla de solicitudes.
 *
 * Se crea de forma idempotente en el primer uso (`if not exists`) en lugar de
 * sumar un archivo a `migrations/`: el proyecto base reserva ese directorio para
 * el esquema de autenticación de la plantilla y sus pruebas verifican que no
 * viaje ninguna migración más en el esqueleto.
 */
let tableReady: Promise<void> | null = null;

async function ensureContactTable(): Promise<void> {
  tableReady ??= (async () => {
    const sql = await getSql();
    await sql.query(`
      create table if not exists contact_requests (
        id text primary key,
        reference text not null unique,
        nombre text not null,
        email text not null,
        organizacion text not null default '',
        interes text not null default 'general',
        mensaje text not null,
        origen text not null default 'contacto',
        consent boolean not null default false,
        created_at timestamptz not null default now()
      )
    `);
  })().catch((error) => {
    tableReady = null;
    throw error;
  });
  return tableReady;
}

function reference(): string {
  const stamp = Date.now().toString(36).toUpperCase();
  const salt = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `LEX-${stamp}${salt}`;
}

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const rate = consumeRateLimit(
          `contact:${getClientAddress(request)}`,
          6,
          10 * 60 * 1000,
        );
        if (!rate.allowed) {
          return Response.json(
            { ok: false, message: "Demasiadas solicitudes desde esta conexión. Esperá unos minutos." },
            {
              status: 429,
              headers: {
                "Retry-After": String(rate.retryAfterSeconds),
                "Cache-Control": "no-store",
              },
            },
          );
        }

        const body = await readBoundedJson<unknown>(request, 16 * 1024);
        if (!body.ok) {
          return Response.json(
            { ok: false, message: body.message },
            { status: body.status },
          );
        }

        const parsed = schema.safeParse(body.value);
        if (!parsed.success) {
          const errors: Record<string, string> = {};
          for (const issue of parsed.error.issues) {
            const field = String(issue.path[0] ?? "form");
            if (!errors[field]) errors[field] = issue.message;
          }
          return Response.json(
            { ok: false, message: "Revisá los campos marcados.", errors },
            { status: 400 },
          );
        }

        const data = parsed.data;
        if (data.website.trim() !== "") {
          // Bot: se descarta en silencio.
          return Response.json({ ok: true, ref: reference() });
        }
        if (!data.consentimiento) {
          return Response.json(
            { ok: false, message: "Revisá los campos marcados.", errors: { consentimiento: "Necesitamos tu consentimiento." } },
            { status: 400 },
          );
        }

        if (!canPersistContactInEnvironment(process.env.NODE_ENV === "production", dbSource)) {
          return Response.json(
            {
              ok: false,
              message: "El registro de solicitudes no está disponible: falta configurar una base de datos persistente. No se guardó el mensaje.",
            },
            { status: 503, headers: { "Cache-Control": "no-store" } },
          );
        }

        const ref = reference();
        const id = crypto.randomUUID();

        try {
          await ensureContactTable();
          const sql = await getSql();
          await sql`
            insert into contact_requests
              (id, reference, nombre, email, organizacion, interes, mensaje, origen, consent)
            values
              (${id}, ${ref}, ${data.nombre}, ${data.email}, ${data.organizacion}, ${data.interes}, ${data.mensaje}, ${data.origen}, ${data.consentimiento})
          `;
        } catch (error) {
          console.error("[contacto] no se pudo registrar la solicitud", {
            ref,
            reason: error instanceof Error ? error.message : String(error),
          });
          return Response.json(
            { ok: false, message: "No pudimos registrar la solicitud. Intentá de nuevo en unos minutos." },
            { status: 500 },
          );
        }

        console.info(`[contacto] solicitud registrada ${ref} · origen=${data.origen} · interes=${data.interes}`);
        return Response.json({ ok: true, ref });
      },
    },
  },
});
