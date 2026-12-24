import { useMemo, useState } from "react";
import {
  APPS,
  GENERATION_LABEL,
  STATUS_LABEL,
  type AppEntry,
  type AppStatus,
} from "@/lib/portal/apps";
import { AppCard } from "./app-card";
import { Trace } from "./section";

type GenerationFilter = "todas" | 1 | 2;
type StatusFilter = "todos" | AppStatus;

const STATUSES: AppStatus[] = ["disponible", "demostracion", "en-desarrollo", "proximamente"];

/** Catálogo público con las doce aplicaciones agrupadas por generación. */
export function Catalog() {
  const [generation, setGeneration] = useState<GenerationFilter>("todas");
  const [status, setStatus] = useState<StatusFilter>("todos");

  const filtered = useMemo(
    () =>
      APPS.filter((app) => {
        const generationOk = generation === "todas" || app.generation === generation;
        const statusOk = status === "todos" || app.status === status;
        return generationOk && statusOk;
      }),
    [generation, status],
  );

  const groups: { generation: 1 | 2; apps: AppEntry[] }[] = [1, 2]
    .map((value) => ({
      generation: value as 1 | 2,
      apps: filtered.filter((app) => app.generation === value),
    }))
    .filter((group) => group.apps.length > 0);

  return (
    <div>
      <div className="filters" role="group" aria-label="Filtrar por generación">
        <span className="filters-label">Generación</span>
        {(["todas", 1, 2] as GenerationFilter[]).map((value) => (
          <button
            key={String(value)}
            type="button"
            className="pill"
            aria-pressed={generation === value}
            onClick={() => setGeneration(value)}
          >
            {value === "todas" ? "Todas" : value === 1 ? "Generación I" : "Generación II"}
          </button>
        ))}
      </div>

      <div className="filters" role="group" aria-label="Filtrar por estado">
        <span className="filters-label">Estado</span>
        <button
          type="button"
          className="pill"
          aria-pressed={status === "todos"}
          onClick={() => setStatus("todos")}
        >
          Todos
        </button>
        {STATUSES.map((value) => (
          <button
            key={value}
            type="button"
            className="pill"
            aria-pressed={status === value}
            onClick={() => setStatus(value)}
          >
            {STATUS_LABEL[value]}
          </button>
        ))}
      </div>

      <p className="catalog-count" aria-live="polite">
        {filtered.length} de {APPS.length} aplicaciones
      </p>

      {groups.length === 0 ? (
        <div className="panel" style={{ marginTop: "1.5rem" }}>
          <p>No hay aplicaciones con esa combinación de filtros.</p>
          <button
            type="button"
            className="btn btn-ghost"
            style={{ marginTop: "0.9rem" }}
            onClick={() => {
              setGeneration("todas");
              setStatus("todos");
            }}
          >
            Quitar filtros
          </button>
        </div>
      ) : (
        groups.map((group) => (
          <section key={group.generation} aria-labelledby={`gen-${group.generation}`}>
            <div className="catalog-group-head">
              <h2 id={`gen-${group.generation}`}>{GENERATION_LABEL[group.generation]}</h2>
              <Trace>{group.apps.length} aplicaciones</Trace>
            </div>
            <div className="app-grid">
              {group.apps.map((app, index) => (
                <AppCard key={app.slug} app={app} delay={index} />
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
