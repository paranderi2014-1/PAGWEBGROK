import type { ErrorComponentProps } from "@tanstack/react-router";
import { TriangleAlert } from "lucide-react";

const FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";

function errorMessage(error: unknown): string {
  if (error instanceof Error && error.message) return error.message;
  if (typeof error === "string" && error) return error;
  return FALLBACK_MESSAGE;
}

export function AppErrorComponent({ error }: ErrorComponentProps) {
  return (
    <main className="notfound">
      <div className="wrap">
        <p className="eyebrow" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
          <TriangleAlert size={16} aria-hidden="true" />
          Error de la aplicación
        </p>
        <h1>Algo falló al mostrar esta página.</h1>
        <p className="notfound-lead" style={{ wordBreak: "break-word" }}>
          {errorMessage(error)}
        </p>
      </div>
    </main>
  );
}
