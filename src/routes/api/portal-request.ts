import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { savePortalRequest } from "@/lib/portal-requests.server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const schema = z.object({
  kind: z.enum(["contacto", "demostracion"]),
  nombre: z.string().trim().min(2).max(120),
  email: z.string().trim().max(160).regex(emailPattern),
  organizacion: z.string().trim().max(160).optional(),
  cargo: z.string().trim().max(120).optional(),
  telefono: z.string().trim().max(60).optional(),
  aplicacion: z.string().trim().max(120).optional(),
  aplicaciones: z.array(z.string().trim().max(120)).max(12).optional(),
  usuarios: z.string().trim().max(60).optional(),
  necesidad: z.string().trim().max(120).optional(),
  tipoConsulta: z.string().trim().max(120).optional(),
  mensaje: z.string().trim().max(4000).optional(),
});

export const Route = createFileRoute("/api/portal-request")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let payload: unknown;
        try {
          payload = await request.json();
        } catch {
          return Response.json({ error: "Solicitud inválida." }, { status: 400 });
        }

        const parsed = schema.safeParse(payload);
        if (!parsed.success) {
          return Response.json(
            { error: "Revisá los datos: hay campos obligatorios incompletos o inválidos." },
            { status: 400 },
          );
        }

        try {
          const id = await savePortalRequest(parsed.data);
          return Response.json({ ok: true, id });
        } catch (error) {
          console.error("[portal-request] no se pudo guardar:", error);
          return Response.json(
            { error: "No pudimos guardar la solicitud. Intente nuevamente en unos minutos." },
            { status: 500 },
          );
        }
      },
    },
  },
});
