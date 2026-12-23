import { getSql } from "@/lib/db";

export interface PortalRequestInput {
  kind: "contacto" | "demostracion";
  nombre: string;
  email: string;
  organizacion?: string;
  cargo?: string;
  telefono?: string;
  aplicacion?: string;
  aplicaciones?: string[];
  usuarios?: string;
  necesidad?: string;
  tipoConsulta?: string;
  mensaje?: string;
}

function optional(value?: string): string | null {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : null;
}

export async function savePortalRequest(input: PortalRequestInput): Promise<number> {
  const sql = await getSql();
  const rows = await sql<{ id: number }>`
    insert into portal_requests (
      kind, nombre, email, organizacion, cargo, telefono,
      aplicacion, aplicaciones, usuarios, necesidad, tipo_consulta, mensaje
    ) values (
      ${input.kind},
      ${input.nombre.trim()},
      ${input.email.trim().toLowerCase()},
      ${optional(input.organizacion)},
      ${optional(input.cargo)},
      ${optional(input.telefono)},
      ${optional(input.aplicacion)},
      ${optional(input.aplicaciones?.join(", "))},
      ${optional(input.usuarios)},
      ${optional(input.necesidad)},
      ${optional(input.tipoConsulta)},
      ${optional(input.mensaje)}
    )
    returning id
  `;

  const id = rows[0]?.id;
  if (typeof id !== "number") {
    throw new Error("La solicitud no pudo confirmarse en la base de datos.");
  }
  return id;
}
