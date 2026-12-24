import { createFileRoute, redirect } from "@tanstack/react-router";

/**
 * El informe de auditoría es documentación interna y no forma parte del portal público.
 * La ruta antigua redirige al inicio para evitar su exposición directa o indexación.
 */
export const Route = createFileRoute("/auditoria")({
  beforeLoad: () => {
    throw redirect({ to: "/" });
  },
});
